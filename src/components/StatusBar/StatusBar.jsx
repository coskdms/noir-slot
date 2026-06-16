import { motion } from 'framer-motion'
import { useGameStore } from '../../store/gameStore.js'
import SoundToggle from './SoundToggle.jsx'

function AnimatedNumber({ value, className }) {
  return (
    <motion.span
      key={value}
      initial={{ scale: 1.3, opacity: 0.6 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={className}
    >
      {value.toLocaleString()}
    </motion.span>
  )
}

export default function StatusBar() {
  const gold = useGameStore((s) => s.gold)
  const debt = useGameStore((s) => s.debt)

  return (
    <div className="flex w-full items-center justify-between rounded-xl border border-noir-purple/30 bg-black/50 px-5 py-3 backdrop-blur">
      <div className="flex items-center gap-2">
        <span className="text-xl">💵</span>
        <div className="flex flex-col leading-none">
          <span className="text-[10px] uppercase tracking-widest text-gray-500">잔고</span>
          <AnimatedNumber value={gold} className="font-display text-2xl text-noir-gold text-glow-gold" />
        </div>
      </div>

      <div className="flex items-center">
        {debt > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xl">🔻</span>
            <div className="flex flex-col leading-none">
              <span className="text-[10px] uppercase tracking-widest text-gray-500">부채</span>
              <AnimatedNumber value={debt} className="font-display text-2xl text-noir-red text-glow-red" />
            </div>
          </div>
        )}
        <SoundToggle />
      </div>
    </div>
  )
}
