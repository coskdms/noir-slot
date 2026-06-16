import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '../../store/gameStore.js'
import { playPhoneRing } from '../../utils/sound.js'

export default function PhoneCall() {
  const incomingCall = useGameStore((s) => s.incomingCall)
  const activeEvent = useGameStore((s) => s.activeEvent)
  const answerCall = useGameStore((s) => s.answerCall)
  const ringRef = useRef(null)

  const ringing = incomingCall && !activeEvent

  // 벨소리 반복
  useEffect(() => {
    if (ringing) {
      playPhoneRing()
      ringRef.current = setInterval(playPhoneRing, 1600)
    }
    return () => clearInterval(ringRef.current)
  }, [ringing])

  return (
    <AnimatePresence>
      {ringing && (
        <motion.button
          onClick={answerCall}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          className="fixed bottom-6 right-6 z-40 flex h-16 w-16 items-center justify-center rounded-full border-2 border-noir-red bg-noir-panel shadow-[0_0_30px_rgba(255,46,99,0.6)]"
          aria-label="전화 받기"
        >
          {/* 흔들리는 전화 아이콘 */}
          <motion.span
            className="text-3xl"
            animate={{ rotate: [0, -18, 18, -18, 18, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 0.3 }}
          >
            ☎️
          </motion.span>
          {/* 퍼지는 링 */}
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-noir-red"
            animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-noir-red text-[10px] font-bold text-white">
            !
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
