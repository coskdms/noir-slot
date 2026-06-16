import { motion } from 'framer-motion'

// 당첨 시 동전·빛 파티클 폭발 (CSS/framer 기반 간단 구현)
const PARTICLES = 18

export default function WinBurst({ kind = 'win' }) {
  const big = kind === 'big' || kind === 'jackpot'
  const count = big ? PARTICLES * 2 : PARTICLES
  const emoji = kind === 'jackpot' ? '💀' : '💵'

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
      {Array.from({ length: count }).map((_, i) => {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4
        const dist = (big ? 160 : 110) + Math.random() * 60
        return (
          <motion.span
            key={i}
            className="absolute text-2xl"
            initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
            animate={{
              x: Math.cos(angle) * dist,
              y: Math.sin(angle) * dist + 40, // 약간 아래로 떨어지는 중력감
              opacity: 0,
              scale: 1.1,
              rotate: Math.random() * 360,
            }}
            transition={{ duration: 0.9 + Math.random() * 0.4, ease: 'easeOut' }}
          >
            {Math.random() > 0.5 ? emoji : '✨'}
          </motion.span>
        )
      })}
    </div>
  )
}
