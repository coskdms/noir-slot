import { WEIGHTED_POOL } from '../data/symbols.js'

/**
 * 가중치 기반 단일 심볼 추첨.
 * @param {Array<{id:string, weight:number}>} pool
 * @returns {string} 심볼 id
 */
export function weightedPick(pool = WEIGHTED_POOL) {
  const total = pool.reduce((sum, item) => sum + item.weight, 0)
  let roll = Math.random() * total
  for (const item of pool) {
    roll -= item.weight
    if (roll < 0) return item.id
  }
  return pool[pool.length - 1].id // 부동소수점 보정
}

/**
 * 릴 3개 결과 추첨.
 * @returns {string[]} 길이 3의 심볼 id 배열
 */
export function spinReels() {
  return [weightedPick(), weightedPick(), weightedPick()]
}

/** [min, max] 정수 랜덤 */
export function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

/** 확률 p (0~1) 로 true */
export function chance(p) {
  return Math.random() < p
}
