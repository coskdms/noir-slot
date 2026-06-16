import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '../../store/gameStore.js'

const MOOD_BORDER = {
  red: 'border-noir-red shadow-[0_0_40px_rgba(255,46,99,0.4)]',
  purple: 'border-noir-purple shadow-[0_0_40px_rgba(160,32,240,0.4)]',
  cyan: 'border-noir-cyan shadow-[0_0_40px_rgba(0,229,255,0.4)]',
}
const MOOD_TEXT = {
  red: 'text-noir-red text-glow-red',
  purple: 'text-noir-purple',
  cyan: 'text-noir-cyan text-glow-cyan',
}

export default function EventModal() {
  const event = useGameStore((s) => s.activeEvent)
  const eventResult = useGameStore((s) => s.eventResult)
  const resolveEvent = useGameStore((s) => s.resolveEvent)
  const closeEvent = useGameStore((s) => s.closeEvent)

  return (
    <AnimatePresence>
      {event && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.8, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className={`mx-4 w-full max-w-sm rounded-2xl border-2 bg-noir-panel/95 p-6 ${
              MOOD_BORDER[event.mood] ?? MOOD_BORDER.purple
            }`}
          >
            {/* 화자 */}
            <div className="mb-4 flex items-center gap-3">
              <span className="text-3xl">{event.icon}</span>
              <span className={`font-display text-2xl tracking-wider ${MOOD_TEXT[event.mood] ?? MOOD_TEXT.purple}`}>
                {event.speaker}
              </span>
            </div>

            {/* 본문 / 결과 */}
            {!eventResult ? (
              <p className="mb-6 whitespace-pre-line font-body leading-relaxed text-gray-200">{event.text}</p>
            ) : (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 whitespace-pre-line font-body leading-relaxed text-noir-gold"
              >
                {eventResult}
              </motion.p>
            )}

            {/* 선택지 / 닫기 */}
            <div className="flex flex-col gap-2">
              {!eventResult ? (
                event.choices.map((choice, i) => (
                  <button
                    key={i}
                    onClick={() => resolveEvent(choice)}
                    className="rounded-lg border border-gray-600 px-4 py-3 text-left font-body text-gray-200 transition hover:border-noir-cyan hover:bg-noir-cyan/10 hover:text-noir-cyan"
                  >
                    {choice.label}
                  </button>
                ))
              ) : (
                <button
                  onClick={closeEvent}
                  className="rounded-lg border border-noir-gold/60 px-4 py-3 font-display text-lg tracking-wider text-noir-gold transition hover:bg-noir-gold/10"
                >
                  계속한다
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
