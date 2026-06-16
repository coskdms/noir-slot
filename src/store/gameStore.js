import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { spinReels, randInt } from '../utils/random.js'
import { evaluate, FIGURE_ID, SKULL_ID } from '../data/payouts.js'
import { pickEvent } from '../data/events.js'

// 초반 후하게 + 천장(pity): 일정 연패 시 소액 당첨 보장.
const EARLY_GAME_SPINS = 10 // 이 횟수까지는 후하게
const PITY_EARLY = 2 // 초반 천장(연패 N → 보장)
const PITY_LATE = 5 // 이후 천장
const EARLY_FORCE_CHANCE = 0.45 // 초반 추가 보정 확률

// 강제 소액 당첨용 릴 생성 (2개 매칭, 이벤트 심볼 회피)
function makeSmallWin() {
  const pairSyms = ['cherry', 'bell', 'gem']
  const sym = pairSyms[randInt(0, pairSyms.length - 1)]
  const fillers = ['cherry', 'bell', 'gem', 'clover', 'seven'].filter((s) => s !== sym)
  const filler = fillers[randInt(0, fillers.length - 1)]
  return [sym, sym, filler]
}

export const BET_OPTIONS = [10, 50, 100, 500] // 'MAX'는 현재 잔고로 계산
export const START_GOLD = 1000

const initialReels = ['cherry', 'bell', 'gem']

export const useGameStore = create(
  persist(
    (set, get) => ({
      // ── 자원
      gold: START_GOLD,
      debt: 0,
      bet: 50,

      // ── 슬롯 (비영속)
      reels: initialReels,
      isSpinning: false,
      pendingResult: null, // 애니메이션 진행 중 확정 결과
      lastResult: null, // { reels, payline, multiplier, payout, isNearMiss }

      // ── 이벤트 (비영속)
      activeEvent: null,
      eventResult: null, // 선택지 처리 후 보여줄 결과 텍스트
      incomingCall: null, // 울리는 전화 (누르면 activeEvent로 승격)

      // ── 통계 (이벤트/스토리 트리거용)
      totalSpins: 0,
      winStreak: 0,
      loseStreak: 0,
      biggestWin: 0,
      spinsSinceWin: 0, // 천장 카운터

      // ── 액션
      setBet: (amount) => {
        if (get().isSpinning) return
        set({ bet: amount })
      },

      getEffectiveBet: () => {
        const { bet, gold } = get()
        return Math.min(bet, gold)
      },

      // 스핀 시작: 베팅 차감 + 결과 확정(애니메이션은 UI가 담당)
      spin: () => {
        const state = get()
        if (state.isSpinning || state.activeEvent) return null
        const bet = Math.min(state.bet, state.gold)
        if (bet <= 0) return null

        let result = spinReels()

        // 초반 후하게 + 천장: 순수 꽝(당첨·이벤트 심볼 모두 없음)일 때만 보정
        const { payline } = evaluate(result)
        const hasEventSymbol = result.includes(FIGURE_ID) || result.includes(SKULL_ID)
        const isNaturalLoss = !payline && !hasEventSymbol
        if (isNaturalLoss) {
          const earlyGame = state.totalSpins < EARLY_GAME_SPINS
          const pityThreshold = earlyGame ? PITY_EARLY : PITY_LATE
          const forceByPity = state.spinsSinceWin >= pityThreshold
          const forceByEarly = earlyGame && Math.random() < EARLY_FORCE_CHANCE
          if (forceByPity || forceByEarly) {
            result = makeSmallWin()
          }
        }

        set({
          gold: state.gold - bet,
          isSpinning: true,
          pendingResult: { reels: result, bet },
          reels: result,
          lastResult: null,
        })
        return result
      },

      // 스핀 종료: 결과 평가 + 보상/이벤트/통계 반영 (UI 애니메이션 완료 후 호출)
      settleSpin: () => {
        const state = get()
        const pending = state.pendingResult
        if (!pending) return
        const { reels, bet } = pending

        // 검은 형체 등장 → 당첨 대신 이벤트 (별도 시스템에서 처리)
        const hasFigure = reels.includes(FIGURE_ID)
        const { payline, multiplier } = evaluate(reels)
        const payout = payline ? Math.floor(bet * multiplier) : 0
        const isWin = payout > 0
        const isNearMiss = detectNearMiss(reels)

        set({
          gold: state.gold + payout,
          isSpinning: false,
          pendingResult: null,
          lastResult: {
            reels,
            payline,
            multiplier,
            payout,
            isWin,
            isNearMiss,
            hasFigure,
            hasSkull: reels.includes(SKULL_ID),
          },
          totalSpins: state.totalSpins + 1,
          winStreak: isWin ? state.winStreak + 1 : 0,
          loseStreak: isWin ? 0 : state.loseStreak + 1,
          biggestWin: Math.max(state.biggestWin, payout),
          spinsSinceWin: isWin ? 0 : state.spinsSinceWin + 1,
        })

        // 스핀 결과에 따른 이벤트 트리거 검사
        const event = pickEvent(get())
        if (event) {
          // 사채업자 전화는 "울리는 전화"로 (누르면 열림), 나머지는 즉시 팝업
          if (event.id === 'loanShark') {
            if (!get().incomingCall) set({ incomingCall: event })
          } else {
            set({ activeEvent: event, eventResult: null })
          }
        }
      },

      // 울리는 전화 받기 → 이벤트 모달로 승격
      answerCall: () => {
        const call = get().incomingCall
        if (!call) return
        set({ activeEvent: call, incomingCall: null, eventResult: null })
      },

      // 이벤트 선택지 처리 → 효과 적용 후 결과 텍스트 노출 (모달은 유지)
      resolveEvent: (choice) => {
        const s = get()
        const effect = choice.effect || { kind: 'none' }
        let resultText = choice.after || ''

        if (effect.kind === 'resources') {
          set({
            gold: Math.max(0, s.gold + (effect.gold || 0)),
            debt: Math.max(0, s.debt + (effect.debt || 0)),
          })
        } else if (effect.kind === 'gamble') {
          const stake = Math.floor(s.gold * effect.ratio)
          const won = Math.random() < 0.5
          set({ gold: won ? s.gold + stake : Math.max(0, s.gold - stake) })
          resultText = won
            ? `동전이 허공에서 멎는다 — 앞면. +${stake.toLocaleString()}💵. 형체가 희미하게 웃는다.`
            : `동전이 떨어진다 — 뒷면. -${stake.toLocaleString()}💵. "...다음엔 더 크게 걸어보지."`
        }

        set({ eventResult: resultText || '...' })
      },

      closeEvent: () => set({ activeEvent: null, eventResult: null }),

      // 자원 조작 (이벤트 결과 적용용)
      addGold: (amount) => set((s) => ({ gold: Math.max(0, s.gold + amount) })),
      addDebt: (amount) => set((s) => ({ debt: Math.max(0, s.debt + amount) })),

      reset: () =>
        set({
          gold: START_GOLD,
          debt: 0,
          bet: 50,
          reels: initialReels,
          isSpinning: false,
          pendingResult: null,
          lastResult: null,
          activeEvent: null,
          eventResult: null,
          incomingCall: null,
          totalSpins: 0,
          winStreak: 0,
          loseStreak: 0,
          biggestWin: 0,
          spinsSinceWin: 0,
        }),
    }),
    {
      name: 'noir-slot-save',
      // 영속 대상: 자원·통계만 (스핀/이벤트 상태는 제외)
      partialize: (s) => ({
        gold: s.gold,
        debt: s.debt,
        bet: s.bet,
        totalSpins: s.totalSpins,
        winStreak: s.winStreak,
        loseStreak: s.loseStreak,
        biggestWin: s.biggestWin,
        spinsSinceWin: s.spinsSinceWin,
      }),
    },
  ),
)

// Near Miss: 당첨은 아니지만 같은 심볼 2개가 떠서 "아쉬운" 경우
function detectNearMiss(reels) {
  const [a, b, c] = reels
  // 앞 두 칸이 같은데 마지막이 다름 (트리플 직전)
  if (a === b && b !== c) return true
  // 양끝이 같은데 가운데가 다름
  if (a === c && a !== b) return true
  return false
}
