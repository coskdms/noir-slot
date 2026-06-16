import { useEffect, useRef, useState } from 'react'
import { motion, useAnimationControls } from 'framer-motion'
import { SYMBOLS, REEL_STRIP, getSymbol } from '../../data/symbols.js'

const SYMBOL_IDS = REEL_STRIP

/**
 * 단일 릴. 스피닝 중에는 심볼을 빠르게 순환(블러)하다가,
 * stopDelay 후 targetSymbol에서 바운스하며 멈춘다.
 */
export default function Reel({ targetSymbol, spinning, stopDelay, onStop }) {
  const [displaySymbol, setDisplaySymbol] = useState(targetSymbol)
  const [blurring, setBlurring] = useState(false)
  const controls = useAnimationControls()
  const cycleRef = useRef(null)
  const stopTimerRef = useRef(null)

  useEffect(() => {
    if (!spinning) return
    setBlurring(true)

    // 빠른 심볼 순환
    cycleRef.current = setInterval(() => {
      setDisplaySymbol(SYMBOL_IDS[Math.floor(Math.random() * SYMBOL_IDS.length)])
    }, 60)

    // 위→아래로 흐르는 느낌
    controls.start({
      y: [0, -12, 0],
      transition: { duration: 0.12, repeat: Infinity, ease: 'linear' },
    })

    // 지정된 시점에 정지
    stopTimerRef.current = setTimeout(() => {
      clearInterval(cycleRef.current)
      setBlurring(false)
      setDisplaySymbol(targetSymbol)
      controls.start({
        y: [-30, 0],
        scale: [1.15, 1],
        transition: { type: 'spring', stiffness: 400, damping: 18 },
      })
      onStop?.()
    }, stopDelay)

    return () => {
      clearInterval(cycleRef.current)
      clearTimeout(stopTimerRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spinning])

  // 스피닝 아님 + 타겟 변경 시 동기화 (초기/복원)
  useEffect(() => {
    if (!spinning) setDisplaySymbol(targetSymbol)
  }, [targetSymbol, spinning])

  const symbol = getSymbol(displaySymbol) ?? getSymbol(SYMBOL_IDS[0])

  return (
    <div className="relative flex h-28 w-24 items-center justify-center overflow-hidden rounded-lg border-2 border-noir-purple/40 bg-black/60 shadow-[inset_0_0_20px_rgba(0,0,0,0.9)] sm:h-32 sm:w-28">
      {/* 상하 그라데이션 마스크 (릴 창 느낌) */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/70 via-transparent to-black/70" />
      <motion.div
        animate={controls}
        className="select-none text-5xl sm:text-6xl"
        style={{ filter: blurring ? 'blur(3px)' : 'none' }}
      >
        {symbol.emoji}
      </motion.div>
    </div>
  )
}

export { SYMBOLS }
