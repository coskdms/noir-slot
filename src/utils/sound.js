// 외부 에셋 없이 Web Audio로 합성하는 효과음.
// 첫 사용자 제스처(SPIN 클릭) 때 AudioContext가 초기화된다.

let ctx = null
let muted = false

try {
  muted = localStorage.getItem('noir-slot-muted') === '1'
} catch {
  /* ignore */
}

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (AC) ctx = new AC()
  }
  if (ctx && ctx.state === 'suspended') ctx.resume()
  return ctx
}

export function isMuted() {
  return muted
}

export function toggleMute() {
  muted = !muted
  try {
    localStorage.setItem('noir-slot-muted', muted ? '1' : '0')
  } catch {
    /* ignore */
  }
  return muted
}

// 단일 톤 재생
function tone({ freq = 440, type = 'sine', dur = 0.15, gain = 0.2, delay = 0, slideTo = null }) {
  const c = ac()
  if (!c || muted) return
  const t0 = c.currentTime + delay
  const osc = c.createOscillator()
  const g = c.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t0)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur)
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  osc.connect(g).connect(c.destination)
  osc.start(t0)
  osc.stop(t0 + dur + 0.02)
}

// 스핀 시작 (휘릭)
export function playSpin() {
  tone({ freq: 180, type: 'sawtooth', dur: 0.25, gain: 0.12, slideTo: 90 })
}

// 릴 정지 (찰칵)
export function playReelStop() {
  tone({ freq: 320, type: 'square', dur: 0.06, gain: 0.15 })
  tone({ freq: 160, type: 'square', dur: 0.05, gain: 0.1, delay: 0.02 })
}

// 당첨 — 등급별
export function playWin(kind = 'win') {
  if (kind === 'jackpot') {
    const notes = [523, 659, 784, 1047, 1319]
    notes.forEach((f, i) => tone({ freq: f, type: 'triangle', dur: 0.25, gain: 0.22, delay: i * 0.09 }))
  } else if (kind === 'big') {
    const notes = [523, 659, 784, 1047]
    notes.forEach((f, i) => tone({ freq: f, type: 'triangle', dur: 0.2, gain: 0.2, delay: i * 0.08 }))
  } else if (kind === 'small') {
    tone({ freq: 660, type: 'triangle', dur: 0.12, gain: 0.16 })
    tone({ freq: 880, type: 'triangle', dur: 0.12, gain: 0.16, delay: 0.08 })
  } else {
    const notes = [523, 659, 784]
    notes.forEach((f, i) => tone({ freq: f, type: 'triangle', dur: 0.15, gain: 0.18, delay: i * 0.07 }))
  }
}

// Near Miss (아쉬운 하강음)
export function playNearMiss() {
  tone({ freq: 500, type: 'sine', dur: 0.3, gain: 0.18, slideTo: 200 })
}

// 꽝
export function playLoss() {
  tone({ freq: 160, type: 'sine', dur: 0.18, gain: 0.1, slideTo: 110 })
}

// 전화벨 (띠링띠링) — 2회 반복
export function playPhoneRing() {
  for (let r = 0; r < 2; r++) {
    const base = r * 0.5
    tone({ freq: 1100, type: 'sine', dur: 0.1, gain: 0.16, delay: base })
    tone({ freq: 1400, type: 'sine', dur: 0.1, gain: 0.16, delay: base + 0.12 })
  }
}
