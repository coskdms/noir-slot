import { useState } from 'react'
import { isMuted, toggleMute } from '../../utils/sound.js'

export default function SoundToggle() {
  const [muted, setMuted] = useState(isMuted())
  return (
    <button
      onClick={() => setMuted(toggleMute())}
      className="ml-2 text-xl opacity-70 transition hover:opacity-100"
      aria-label={muted ? '소리 켜기' : '소리 끄기'}
      title={muted ? '소리 켜기' : '소리 끄기'}
    >
      {muted ? '🔇' : '🔊'}
    </button>
  )
}
