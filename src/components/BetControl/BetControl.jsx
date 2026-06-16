import { useGameStore, BET_OPTIONS } from '../../store/gameStore.js'

export default function BetControl() {
  const bet = useGameStore((s) => s.bet)
  const gold = useGameStore((s) => s.gold)
  const isSpinning = useGameStore((s) => s.isSpinning)
  const activeEvent = useGameStore((s) => s.activeEvent)
  const setBet = useGameStore((s) => s.setBet)
  const spin = useGameStore((s) => s.spin)

  const isMax = bet >= gold && gold > 0
  const effectiveBet = Math.min(bet, gold)
  const canSpin = !isSpinning && !activeEvent && gold > 0

  return (
    <div className="flex w-full flex-col items-center gap-4">
      {/* 베팅 선택 */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {BET_OPTIONS.map((amount) => (
          <button
            key={amount}
            disabled={isSpinning}
            onClick={() => setBet(amount)}
            className={`rounded-lg border px-4 py-2 font-display text-lg tracking-wider transition
              ${
                bet === amount
                  ? 'border-noir-cyan bg-noir-cyan/20 text-noir-cyan text-glow-cyan'
                  : 'border-gray-700 text-gray-400 hover:border-noir-cyan/50'
              }
              disabled:opacity-40`}
          >
            {amount}
          </button>
        ))}
        <button
          disabled={isSpinning || gold <= 0}
          onClick={() => setBet(gold)}
          className={`rounded-lg border px-4 py-2 font-display text-lg tracking-wider transition
            ${
              isMax
                ? 'border-noir-red bg-noir-red/20 text-noir-red text-glow-red'
                : 'border-gray-700 text-gray-400 hover:border-noir-red/50'
            }
            disabled:opacity-40`}
        >
          MAX
        </button>
      </div>

      {/* SPIN 버튼 */}
      <button
        disabled={!canSpin}
        onClick={() => spin()}
        className={`group relative w-full max-w-xs rounded-xl border-2 py-4 font-display text-3xl tracking-[0.4em] transition
          ${
            canSpin
              ? 'border-noir-red bg-noir-red/10 text-noir-red text-glow-red animate-glowPulse hover:bg-noir-red/20'
              : 'border-gray-700 text-gray-600'
          }`}
      >
        {isSpinning ? '...' : 'SPIN'}
        <span className="mt-1 block text-xs tracking-normal text-gray-500">
          베팅 {effectiveBet.toLocaleString()}💵
        </span>
      </button>

      {gold <= 0 && (
        <p className="text-center text-sm text-noir-red animate-flicker">빈털터리다... 누군가 연락이 올지도.</p>
      )}
    </div>
  )
}
