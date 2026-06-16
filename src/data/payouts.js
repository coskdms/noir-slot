// 당첨 조합 & 배율 — DESIGN.md §2 기준
// 우선순위 높은 것부터 평가 (배열 위→아래 순서로 첫 매칭 채택)

// multiplier는 시뮬 튜닝 완료값 (RTP ~82%). DESIGN.md §2/§10 참고.
export const PAYLINES = [
  { id: 'skull3', match: ['skull', 'skull', 'skull'], multiplier: 300, label: '💀 잭팟!', kind: 'jackpot' },
  { id: 'seven3', match: ['seven', 'seven', 'seven'], multiplier: 80, label: '🎰 세븐!', kind: 'big' },
  { id: 'clover3', match: ['clover', 'clover', 'clover'], multiplier: 30, label: '🍀 클로버 트리플', kind: 'big' },
  { id: 'gem3', match: ['gem', 'gem', 'gem'], multiplier: 18, label: '💎 보석 트리플', kind: 'win' },
  { id: 'bell3', match: ['bell', 'bell', 'bell'], multiplier: 10, label: '🔔 종 트리플', kind: 'win' },
  { id: 'cherry3', match: ['cherry', 'cherry', 'cherry'], multiplier: 6, label: '🍒 체리 트리플', kind: 'win' },
  // 2개 매칭 (앞 두 칸) — 소액 위로금, 잦은 도파민
  { id: 'gem2', match: ['gem', 'gem', null], multiplier: 3, label: '💎 보석 2개', kind: 'small' },
  { id: 'bell2', match: ['bell', 'bell', null], multiplier: 2, label: '🔔 종 2개', kind: 'small' },
  { id: 'cherry2', match: ['cherry', 'cherry', null], multiplier: 1.5, label: '🍒 체리 2개', kind: 'small' },
]

// 검은 형체 심볼은 별도 처리 (당첨 대신 이벤트 트리거)
export const FIGURE_ID = 'figure'
export const SKULL_ID = 'skull'

// null = 와일드(아무 심볼이나 허용)
function lineMatches(reels, pattern) {
  return pattern.every((p, i) => p === null || reels[i] === p)
}

/**
 * 릴 결과를 평가해 당첨 정보를 반환.
 * @param {string[]} reels - 길이 3의 심볼 id 배열
 * @returns {{ payline: object|null, multiplier: number }}
 */
export function evaluate(reels) {
  for (const line of PAYLINES) {
    if (lineMatches(reels, line.match)) {
      return { payline: line, multiplier: line.multiplier }
    }
  }
  return { payline: null, multiplier: 0 }
}
