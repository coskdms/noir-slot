// 슬롯 심볼 정의 — DESIGN.md §2 기준
// weight 합 = 100 (확률 직관적 계산용)
// asset: 추후 AI 이미지로 교체할 키 (src/assets/symbols/<asset>.png)

// weight 합 = 100. RTP ~82% / 당첨률 ~18% / 이벤트율 ~6% 로 시뮬 튜닝 완료.
export const SYMBOLS = {
  cherry: { id: 'cherry', name: '체리', emoji: '🍒', weight: 30, rarity: 'common', asset: 'cherry' },
  bell: { id: 'bell', name: '종', emoji: '🔔', weight: 25, rarity: 'common', asset: 'bell' },
  gem: { id: 'gem', name: '보석', emoji: '💎', weight: 18, rarity: 'uncommon', asset: 'gem' },
  clover: { id: 'clover', name: '클로버', emoji: '🍀', weight: 15, rarity: 'uncommon', asset: 'clover' },
  seven: { id: 'seven', name: '세븐', emoji: '🎰', weight: 8, rarity: 'rare', asset: 'seven' },
  figure: { id: 'figure', name: '검은 형체', emoji: '🕴️', weight: 2, rarity: 'special', asset: 'figure' },
  skull: { id: 'skull', name: '해골', emoji: '💀', weight: 2, rarity: 'legendary', asset: 'skull' },
}

// 릴에 들어갈 심볼 id 배열 (순서 = 릴 띠 순서, 애니메이션용)
export const REEL_STRIP = Object.keys(SYMBOLS)

// 가중치 추첨용 풀 (id, weight 쌍)
export const WEIGHTED_POOL = Object.values(SYMBOLS).map((s) => ({
  id: s.id,
  weight: s.weight,
}))

export const getSymbol = (id) => SYMBOLS[id]
