# FFFFysics 로고 파일

원본 `Logo.png`(1254 × 1254 px)를 Adobe Illustrator 31.0.1에서 벡터로 다시 작도했다. (2027. 01. 02.)

> Illustrator 원본(`.ai`)은 이 저장소에 올리지 않는다. 아래에서 AI라고 적은 파일은 로컬에만 있다. 벡터 편집에는 SVG나 PDF를 쓴다.

## 파일

| 이름 | 용도 |
|---|---|
| `FFFFysics_logo_color` | 기본형. 흰 바탕 |
| `FFFFysics_logo_black` | 단색 인쇄, 도장, 각인 |
| `FFFFysics_logo_white` | 어두운 바탕 |
| `FFFFysics_logo_color_CMYK` | 인쇄소 전달 (AI, PDF) |
| `FFFFysics_symbol_color`, `_white` | 심볼만 |
| `FFFFysics_wordmark_black` | 글자만 |
| `AI/FFFFysics_logo_editable` | 수정용. 선 굵기가 살아 있음 |

- `_editable`을 뺀 모든 파일은 선과 글자를 면으로 바꿨다. 크기를 바꿔도 굵기 비율이 유지되고 글꼴이 필요 없다.
- PNG는 투명 배경, 기본형 4052 × 3540 px. `_white.ai`의 어두운 배경은 미리보기용이며 SVG·PDF·PNG에는 없다.
- 레이어: Flux, Field, Flow, Force, Wordmark, Tagline.

## 색

| 이름 | RGB | CMYK |
|---|---|---|
| 청록 | `#0AD8CF` (10, 216, 207) | 70 / 0 / 27 / 0 |
| 검정 | `#000000` | 0 / 0 / 0 / 100 |

청록 RGB는 원본 청록 픽셀을 잰 값을 바탕으로 정했다. 이 색은 CMYK로 그대로 낼 수 없어 인쇄하면 더 차분해진다. CMYK 값은 눈대중 근사이므로 인쇄 전에 교정쇄로 확인한다.

## 판단 근거

- 곡선은 원본 선의 중심을 재서 베지어로 맞췄다. 심볼 곡선의 오차는 RMS 약 0.08 px, 최대 0.56 px (원본 픽셀 기준).
- 글자는 글꼴을 쓰지 않고 원본 모양을 따라 새로 그렸다.
- 원본에서 바로잡은 곳:
  - 점 왼쪽에 유선과 겹쳐 있던 짧은 점선 조각을 뺐다.
  - 자기력선이 굵은 유선과 만나는 곳의 끊김을 위아래 대칭으로 맞췄다 (원본은 위쪽만 끊김).
  - 세 유선이 굵은 유선에 매끄럽게 붙도록 했다.
  - 점선 간격, F 네 개의 간격, 낱말 사이 간격을 고르게 했다.
  - 힘 화살표가 점의 중심에서 나가도록 약 1 px 옮겼다.
  - 워드마크를 왼쪽으로 약 6 px, 태그라인을 약 13 px 옮겨 둘 다 점의 세로축에 가운데를 맞췄다.

## 단순형 (아이콘, 파비콘)

작은 크기에서 읽히도록 유선 하나, 점, 힘 화살표만 남겼다. 약 160 px보다 작게 쓸 때는 로고 대신 이것을 쓴다.

| 이름 | 용도 |
|---|---|
| `FFFFysics_icon_color`, `_black`, `_white` | 투명 배경 아이콘 |
| `FFFFysics_icon_16px` | 16 px 전용. 점을 채움 |
| `FFFFysics_icon_tile_light`, `_tile_dark` | 바탕과 여백이 있는 정사각형. 프로필 사진, 앱 아이콘 (원형으로 잘려도 안전) |
| `AI/FFFFysics_icon_editable` | 수정용 |
| `favicon/` | 웹사이트용 묶음. `favicon.ico`는 16·32·48 px, `favicon.svg`는 다크 모드에서 선이 흰색으로 바뀜 |

```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

`icon-192.png`, `icon-512.png`는 웹 앱 매니페스트용이다.

- 후보 비교: 수직면을 넣으면 글자 K로 읽혔고, 자기력선까지 넣으면 16 px에서 뭉개졌다. 그래서 둘 다 뺐다.
- 로고와 달리 점을 유선 위에 정확히 올렸다.

## 주제별 로고 (Flow, Flux, Field, Force)

기존 심볼에서 해당 층만 강조하고 나머지는 회색으로 낮췄다. (2027. 01. 02.)

| 이름 | 강조하는 것 |
|---|---|
| `FFFFysics_flow_…` | 세 유선과 굵은 유선 |
| `FFFFysics_flux_…` | 수직면과 그 면을 지나는 화살표 두 개 |
| `FFFFysics_field_…` | 자기력선과 축 |
| `FFFFysics_force_…` | 힘 화살표 |

- 각각 `_color`(흰 바탕), `_white`(어두운 바탕), `_color_CMYK`(인쇄, AI·PDF), `_editable`(수정용, AI)이 있다.
- 사이트는 About의 Four lenses에서 밝은 테마에 `_color`, 어두운 테마에 `_white` SVG를 쓴다. 글자가 읽히도록 폭 160 px 이상으로 둔다.
- 네 로고는 판 크기와 점의 위치가 같아 서로 바꿔 끼워도 그림이 움직이지 않는다.
- 회색은 `#C6C6C6` (K22)이다. `_white`는 회색 대신 흰색 26 % 투명도를 써서 어떤 어두운 바탕에도 맞는다.
- 강조선은 기존 선을 3 단위씩 굵게 한 것이다 (원본 픽셀 기준, 2.6 → 5.6). 점은 지름을 키웠다.

시안(1200 × 1000 px PNG)에서 굵기와 위치를 재서 맞췄고, 다음은 시안과 다르게 바로잡았다.

- 낱말(Flow 등)이 FFFFysics보다 약 1 px 아래에 있어 밑선을 맞췄다.
- Field의 글자를 약 1 px 왼쪽으로 옮겨 점의 세로축에 가운데를 맞췄다.
- 점 옆에 삐져나온 점선 조각을 뺐다.
- 점 오른쪽 아래에서 갈라져 보이던 유선 합류부를 한 줄기로 이었다.
- 회색 선이 겹치는 곳이 더 진해지지 않도록 한 면으로 합쳤다.

## 다시 만들기

`source/build_logo.jsx`를 Illustrator의 파일 > 스크립트 > 기타 스크립트로 실행하면 이 폴더의 AI·SVG·PDF·PNG를 덮어쓴다.

아이콘은 `source/build_icon.jsx`로 같은 방법으로 만든다. `favicon/` 묶음은 이 스크립트에 포함되지 않으며 아이콘 PNG와 SVG에서 따로 만들었다.

주제별 로고는 `source/build_sections.jsx`로 만든다.
