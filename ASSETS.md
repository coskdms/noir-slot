# 🎨 noir-slot — AI 에셋 생성 프롬프트

> 스타일: 네온 누아르 (비 온 도시·사이버펀크 키치, 검정 배경 + 붉은·보라·시안 네온 + 골드).
> 워크플로우: 아래 프롬프트로 이미지 생성(Midjourney / DALL·E / Stable Diffusion 등)
> → `src/assets/`에 저장 → 코드 연결.

---

## 0. 공통 스타일 앵커 (모든 프롬프트에 포함)

영문 프롬프트가 결과가 좋으므로 영어로 작성. 아래 문구를 각 프롬프트 끝에 붙여 톤을 통일.

**STYLE ANCHOR (copy into every prompt):**
```
neon noir aesthetic, dark moody atmosphere, rainy cyberpunk casino,
deep black background (#0a0a0f), glowing neon accents in crimson red (#ff2e63),
electric purple (#a020f0) and cyan (#00e5ff), gold highlights (#ffd700),
volumetric fog, soft bloom, cinematic lighting, high contrast, vignette,
clean vector-friendly shapes, no text, no watermark
```

**색상 레퍼런스**
- 배경: `#0a0a0f` / 네온 레드: `#ff2e63` / 퍼플: `#a020f0` / 시안: `#00e5ff` / 골드: `#ffd700`

**도구별 팁**
- Midjourney: 끝에 `--style raw --ar <비율>` 추가. 일관성 위해 `--seed <고정값>` 사용.
- DALL·E / GPT image: 비율은 문장으로 ("16:9 widescreen", "square 1:1").
- Stable Diffusion: 아래 Negative prompt 같이 사용.

**Negative prompt (SD용 공통):**
```
text, letters, watermark, signature, blurry, low quality, jpeg artifacts,
extra limbs, deformed, cluttered, busy background, realistic photo
```

---

## 1. 배경 — 도박장 내부 (16:9)

```
Interior of a rundown underground gambling den in a rainy neon city at night,
viewed from the player's seat facing a wall of slot machines, atmospheric haze
and neon reflections on a wet floor, empty smoky room, lonely and ominous mood,
[STYLE ANCHOR], 16:9 widescreen, environment art, background plate
```
- 비율: 16:9 / 용도: 화면 전체 배경 (어둡게, 가운데가 비어야 UI가 위에 올라감)

---

## 2. 슬롯머신 프레임 (정면, 투명 배경)

```
Front view of a single vintage slot machine reimagined in neon noir style,
ornate metal frame with glowing crimson and purple neon tube edges, three empty
reel windows in the center (dark, ready for symbols to be overlaid), gold trim,
art deco meets cyberpunk, centered, isolated on transparent background,
[STYLE ANCHOR], product shot, PNG with transparency, 3:4 portrait
```
- 비율: 3:4 / **투명 배경(PNG) 필수** / 릴 창은 비워둘 것 (심볼은 코드로 얹음)

---

## 3. 심볼 7종 (정사각, 투명 배경, 통일 스타일)

> ⚠️ 7개를 **같은 seed / 같은 스타일 문구**로 생성해 통일감 유지. 가능하면 한 번에 시트로 뽑고 잘라내기.

**공통 래퍼:**
```
A single slot machine symbol icon, [SYMBOL], glowing neon outline, emblem style,
centered, isolated on transparent background, consistent icon set,
[STYLE ANCHOR], square 1:1, PNG with transparency, game UI icon
```

각 `[SYMBOL]` 자리에 넣을 것:
- 🍒 체리: `a pair of glossy cherries with neon crimson glow`
- 🔔 종: `a brass bell with cyan neon glow`
- 💎 보석: `a faceted diamond gem with purple neon glow`
- 🍀 클로버: `a four-leaf clover with green-cyan neon glow`
- 🎰 세븐: `a stylized golden number seven '7' with gold and red glow`
- 🕴️ 검은 형체: `a faceless dark silhouette of a man in a hat and coat, thin glowing purple outline, mysterious`
- 💀 해골: `a skull emblem with eerie crimson neon glow, ominous`

- 비율: 1:1 / **투명 배경 필수** / 7개 동일 톤·동일 굵기 글로우

---

## 4. 검은 형체 캐릭터 (전신/반신, 투명 배경)

```
Full body silhouette of a mysterious man in a long coat and wide-brimmed hat,
faceless, only a thin glowing purple-cyan neon outline defines his shape,
standing still and ominous, smoke curling around him, looming presence,
isolated on transparent background, [STYLE ANCHOR], 3:4 portrait,
character art, PNG with transparency
```
- 비율: 3:4 / **투명 배경 필수** / 이벤트 등장·엔딩 컷신용

---

## 5. 이름 없는 칩 클로즈업 (도입 컷신)

```
Extreme close-up of a single mysterious casino chip held in shadow,
worn metallic surface, faint engraving on the back, glowing softly with neon
rim light, dramatic noir lighting, shallow depth of field, sense of fate and
temptation, [STYLE ANCHOR], 16:9 widescreen, cinematic still
```
- 비율: 16:9 / 용도: 인트로 컷신 ("코트 주머니의 칩")

---

## 6. 이벤트 모달 프레임 (투명 배경 권장)

```
A dark ornate dialog panel frame for a game UI, neon noir style, glowing crimson
and purple neon border, smoky semi-transparent dark interior, art deco corners,
empty center for text, isolated frame, [STYLE ANCHOR], PNG with transparency,
4:3 panel, UI asset
```
- 용도: 전화·검은 형체 이벤트 팝업 테두리 / 가운데는 비워서 대사 텍스트 얹음

---

## 생성 순서 추천

1. **심볼 7종 먼저** (게임 작동에 필수) → 통일 스타일 확보가 제일 중요
2. **배경** (분위기 80%)
3. **슬롯 프레임**
4. **검은 형체** → 이벤트/스토리용
5. **칩, 모달 프레임** → 컷신·UI 폴리싱

## 저장 위치
```
noir-slot/src/assets/
├─ bg/        배경, 칩 컷신
├─ machine/   슬롯 프레임, 모달 프레임
├─ symbols/   심볼 7종 (cherry.png, bell.png, gem.png, clover.png, seven.png, figure.png, skull.png)
└─ characters/ 검은 형체
```
