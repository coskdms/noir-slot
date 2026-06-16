// 이벤트 정의 — DESIGN.md §4, §11 (누아르 스토리) 기준
// effect 스키마 (store.resolveEvent가 해석):
//   { kind: 'resources', gold?: n, debt?: n }   자원 증감
//   { kind: 'gamble', ratio: 0~1 }              현재 잔고의 ratio만큼 50/50 도박
//   { kind: 'none' }                            아무 일 없음 (대사만)

// 검은 형체 대사 풀 (폭로 1~2 떡밥 섞음) — 등장마다 랜덤 선택
const FIGURE_LINES = [
  '또 너군. ...이 도시, 들어온 문이 어디였는지 기억나나?',
  '운을 시험하는 게 즐겁나? 다들 처음엔 그랬지.',
  '나가는 길? ...아직도 그걸 찾고 있어?',
  '여기 사람들은 다 "곧 떠날 거"라고 하더군. 아무도 안 떠나지만.',
]

export const EVENTS = {
  // ① 사채업자 전화 — 빈털터리일 때
  loanShark: {
    id: 'loanShark',
    speaker: '낯선 전화',
    icon: '☎',
    mood: 'red',
    text: '"이봐, 빈털터리가 됐다며? ...500 빌려줄까. 이자는... 뭐, 나중에 얘기하지."',
    choices: [
      { label: '빌린다 (+500💵 / 부채 750)', effect: { kind: 'resources', gold: 500, debt: 750 } },
      { label: '거절한다', effect: { kind: 'none' }, after: '"...후회할 텐데."' },
    ],
  },

  // ② 검은 형체 — 큰 당첨 직후 or 형체 심볼 등장
  figure: {
    id: 'figure',
    speaker: '이름 모를 행인',
    icon: '🕴️',
    mood: 'purple',
    text: null, // 런타임에 FIGURE_LINES에서 채움
    lines: FIGURE_LINES,
    extra: '"...그 돈, 절반을 걸고 운을 한 번 더 시험해보지 않겠나. 두 배가 되거나, 잃거나."',
    choices: [
      { label: '건다 (잔고 50% 도박)', effect: { kind: 'gamble', ratio: 0.5 } },
      { label: '물러난다', effect: { kind: 'none' }, after: '"...현명하군. 다음엔 다를지도." 형체는 안개 속으로 사라진다.' },
    ],
  },

  // ③ 해골 — 슬롯에 💀 등장 (잭팟 아님)
  skullOmen: {
    id: 'skullOmen',
    speaker: '???',
    icon: '💀',
    mood: 'red',
    text: '릴에 해골이 스쳤다. 등줄기가 서늘하다. 누군가 동전을 바치라 속삭인다.',
    choices: [
      { label: '동전을 바친다 (-100💵)', effect: { kind: 'resources', gold: -100 }, after: '서늘함이 가신다. ...기분 탓이겠지.' },
      { label: '무시한다', effect: { kind: 'none' }, after: '속삭임이 멎는다. 하지만 뭔가 지켜보는 느낌이다.' },
    ],
  },
}

/**
 * 스핀 종료 후 상태로 발동할 이벤트를 결정. (우선순위: 형체 > 해골 > 사채업자)
 * @param {object} state - { gold, lastResult }
 * @returns {object|null} 표시할 이벤트 (text 채워서 반환) 또는 null
 */
export function pickEvent(state) {
  const { gold, lastResult } = state
  if (!lastResult) return null

  // ① 검은 형체 심볼 등장 → 형체 이벤트
  if (lastResult.hasFigure) {
    const ev = EVENTS.figure
    const line = ev.lines[Math.floor(Math.random() * ev.lines.length)]
    return { ...ev, text: line + '\n\n' + ev.extra }
  }

  // ② 해골 등장 (잭팟 제외) → 불길한 전조
  if (lastResult.hasSkull && lastResult.payline?.kind !== 'jackpot') {
    return { ...EVENTS.skullOmen }
  }

  // ③ 빈털터리 → 사채업자 전화 (베팅 불가 수준)
  if (gold < 10) {
    return { ...EVENTS.loanShark }
  }

  return null
}
