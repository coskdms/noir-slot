import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Reel from './Reel.jsx'
import WinBurst from './WinBurst.jsx'
import { useGameStore } from '../../store/gameStore.js'
import { playSpin, playReelStop, playWin, playNearMiss, playLoss } from '../../utils/sound.js'

// 릴 정지 시점 (ms) — 갈수록 길어져 긴장감/Near Miss 연출
const STOP_DELAYS = [700, 1150, 1750]

export default function SlotMachine() {
  const reels = useGameStore((s) => s.reels)
  const pendingResult = useGameStore((s) => s.pendingResult)
  const isSpinning = useGameStore((s) => s.isSpinning)
  const lastResult = useGameStore((s) => s.lastResult)
  const settleSpin = useGameStore((s) => s.settleSpin)

  const [reelsSpinning, setReelsSpinning] = useState(false)
  const [shake, setShake] = useState(false)
  const stoppedRef = useRef(0)

  // 스핀 시작 감지
  useEffect(() => {
    if (pendingResult && isSpinning) {
      stoppedRef.current = 0
      setReelsSpinning(true)
      playSpin()
    }
  }, [pendingResult, isSpinning])

  const handleReelStop = () => {
    stoppedRef.current += 1
    playReelStop()
    if (stoppedRef.current >= 3) {
      setReelsSpinning(false)
      settleSpin()
    }
  }

  // 결과 사운드 + 큰 당첨 시 화면 흔들림
  useEffect(() => {
    if (!lastResult) return
    if (lastResult.isWin) {
      playWin(lastResult.payline?.kind)
      if (['big', 'jackpot'].includes(lastResult.payline.kind)) {
        setShake(true)
        const t = setTimeout(() => setShake(false), 500)
        return () => clearTimeout(t)
      }
    } else if (lastResult.isNearMiss) {
      playNearMiss()
    } else {
      playLoss()
    }
  }, [lastResult])

  const targets = pendingResult?.reels ?? reels

  return (
    <div className={`relative ${shake ? 'animate-shake' : ''}`}>
      {/* 슬롯 프레임 */}
      <div className="relative rounded-2xl border-2 border-noir-red/60 bg-noir-panel/80 p-5 shadow-[0_0_30px_rgba(255,46,99,0.3)]">
        <div className="mb-1 text-center font-display text-2xl tracking-[0.3em] text-noir-gold text-glow-gold">
          NOIR SLOT
        </div>
        <div className="flex gap-3">
          {targets.map((sym, i) => (
            <Reel
              key={i}
              targetSymbol={sym}
              spinning={reelsSpinning}
              stopDelay={STOP_DELAYS[i]}
              onStop={handleReelStop}
            />
          ))}
        </div>

        {/* 당첨 라인 표시 */}
        <div className="mt-2 h-[2px] w-full bg-gradient-to-r from-transparent via-noir-red to-transparent opacity-60" />
      </div>

      {/* 당첨 파티클 */}
      <AnimatePresence>
        {lastResult?.isWin && <WinBurst key={lastResult.payout + '-' + Math.random()} kind={lastResult.payline?.kind} />}
      </AnimatePresence>

      {/* 결과 메시지 */}
      <ResultBanner result={lastResult} spinning={reelsSpinning || isSpinning} />
    </div>
  )
}

function ResultBanner({ result, spinning }) {
  if (spinning) {
    return (
      <div className="mt-4 h-10 text-center font-display text-xl tracking-widest text-noir-cyan/80 animate-pulse">
        SPINNING...
      </div>
    )
  }
  if (!result) {
    return <div className="mt-4 h-10 text-center font-body text-noir-cyan/40">행운을 빌어보시지.</div>
  }
  if (result.isWin) {
    return (
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="mt-4 h-10 text-center font-display text-2xl tracking-wider text-noir-gold text-glow-gold"
      >
        {result.payline.label} +{result.payout.toLocaleString()}💵
      </motion.div>
    )
  }
  if (result.isNearMiss) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-4 h-10 text-center font-display text-xl tracking-wider text-noir-red text-glow-red"
      >
        아아... 아깝다.
      </motion.div>
    )
  }
  return <div className="mt-4 h-10 text-center font-body text-gray-500">꽝.</div>
}
