# 그림 모듈

앱은 그림을 세 개의 전역 객체로만 씁니다. 같은 모양의 객체를 내보내는 파일로 바꾸면 그림체를 통째로 갈아 끼울 수 있습니다.
(`doll.js`~`doll3.js`, `presets.js`~`presets3.js`는 샘플 단계의 옛 버전이며 앱은 쓰지 않습니다.)

## `Doll4` — 종이인형 (`doll4.js`)

`Doll4.draw(cfg, opt)` 는 SVG 문자열을 돌려줍니다. 좌표계는 `viewBox 0 0 300 440`, 가운데 x=150, 발끝 y≈400.

```js
cfg = {
  skin: '#ffe2cf', eyes: '#7d9a4a',            // 피부색, 눈 색
  hair: { style, bangs, sides, color, tie },    // 아래 표
  makeup: { lips, blush, shadow, sticker },     // 색 3개와 true/false
  face: { bow: true },                          // 윗입술 선(선택)
  dress: { type, main, sub, accent, motif, motifColor, gloves, apron, patch, ribbon },
  tights: '#ffffff',                            // 스타킹 색(선택)
  shoes: { type, color },
  acc: ['tiara', 'necklace'],                   // 장식 이름들
  accColor, capeColor, gem,                     // 머리띠·리본 색, 망토 색, 보석 색
  prop: 'wand',                                 // 손에 든 것
}
opt = { viewBox: '40 14 220 232', shadow: false, base: true, attrs: 'class="x"' }
```

| 항목 | 쓸 수 있는 값 |
|---|---|
| `hair.style` | `long` `wavy` `bob` `twin` `buns` `updo` `sidepony` `longbraid` `twinbraid` |
| `hair.bangs` | `full` `side` `center` `curtain` `sweep` |
| `hair.sides` | `none` `hime` `wisp` `curl` (앱은 `none`만 씀) |
| `dress.type` | `ballgown` `aline` `frill` `tutu` `hanbok` |
| `dress.motif` | `star` `snow` `apple` `bell` `flower` `heart` |
| `shoes.type` | `flat` `boots` `glass` `ballet` |
| `acc` | `tiara` `circlet` `flowercrown` `leafcrown` `hairband` `bigbow` `starpin` `rosepin` `necklace` `pearls` `earrings` `wings` `cape` `capeclasp` |
| `prop` | `apple` `slipper` `flowers` `wand` |

겹치는 순서: 뒷머리 → 등 장식 → 다리 → 신발 → 몸 → 드레스 → 팔 → 소매·장갑 → 목 장식 → 손에 든 것 → 앞으로 늘어진 머리 → 얼굴 → 앞머리 → 머리 장식.
문제 그림과 아이콘이 쓰는 도우미: `shade` `star` `sparkle` `heart` `bow` `flower` `apple` `leaf`.

## `Presets4` — 세 공주 (`presets4.js`)

`Presets4.PRINCESSES[key]` = `{ name, skin, eyes, gem, face, hair, makeup, outfits: [{ label, price, dress, shoes, acc, prop }] }`,
key는 `cinderella` `snowwhite` `rapunzel`. 공주를 더하려면 여기에 넣고 `js/catalog.js`의 `DEFAULT_LOOK`, `HOME`에도 같은 key를 넣습니다.

## `Scenes` — 배경 (`scenes.js`)

`Scenes.draw(name, attrs)` 는 `viewBox 0 0 720 480` SVG 문자열을 돌려줍니다. name은 `palace` `forest` `tower`.

## 그림 파일(PNG 등)로 바꾸려면

`draw()`가 SVG 문자열 대신 `<img>`를 겹쳐 놓은 HTML 문자열을 돌려줘도 됩니다. 다만 옷·머리·장식이 정확히 겹치려면
모든 조각이 같은 크기(300×440 비율)의 투명 배경에 같은 자리로 그려져 있어야 합니다.

## `Pets` — 펫 (`pets.js`)

`Pets.draw(kind, { color, acc: ['crown', 'scarf'], accColor: { crown: '#ffd84d' } }, size)` 는 SVG 문자열을 돌려줍니다. 좌표계는 `viewBox 0 -14 200 214`, 발끝 y≈184.

- `kind`: `puppy` `kitty` `bunny` `bear` `fox` `lamb` `unicorn` `slime` `dragon` `ghost` `fluffy` `cloud` `mushroom` `octo` (`Pets.KINDS[kind]`에 이름·기본 색·색 4가지·소품 자리)
- `acc`: `bow` `starclip` `cherry` / `crown` `flowers` `party` `witch` `beret` `tophat` `straw` `santa` `chef` `halo` / `glasses` `shades` `cheek` / `scarf` `necklace` `bowtie` `bell` `lei` / `wings` `angel` `cape` `balloon` (`Pets.ACC`)
- 펫마다 `at`에 소품을 놓을 자리(머리 위, 리본, 목, 눈, 머리 둘레)가 있어서 같은 소품이 모든 펫에 맞게 놓입니다.

## 더한 드레스와 장식 (`gowns.js`)

`Doll4.extend({ dress, head, neck, back, prop })`로 새 드레스 모양과 장식을 더합니다. 그리는 도구는 `Doll4.kit`에 있습니다.

| 항목 | 더한 값 |
|---|---|
| `dress.type` | `tiered` `mermaid` `petal` `starry` `grand` `rose` `rainbow` `butterfly` `pearl` |
| `acc` | `pearltiara` `queencrown` `veil` + `veilband` `butterflypin` `starband` `heartclip` `choker` `locket` `butterflywings` `backbow` |
| `prop` | `fan` `parasol` `purse` `mirror` `heartwand` |

손에 든 소품은 앞으로 늘어진 머리 위에 그려서 땋은 머리에 가리지 않습니다.
