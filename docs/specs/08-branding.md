# 08. 브랜딩 기준 (Branding)

- 상태: 브랜드 기준. **웹사이트 구현 값은 [09 디자인 컨벤션](09-design-conventions.md)을 따른다** (Decision D33, 2026-11-30)
  - 웹 시안(`26:30`)은 그린 `#CCFA78`, 잉크 `#282828`/`#171717`, 서체 DM Sans 하나를 쓴다. 아래 §2.2, §3.2, §5, §6은 그 전에 세운 잠정안이며, 웹에서는 09 문서가 우선한다.
- 확인일: 2026-11-30
- 원본: Figma *ELCA – Website Design System 2026* → [Branding 프레임 `81:2305`](https://www.figma.com/design/VAkjcHnlDZpzDVJ5tp78ny/ELCA-%E2%80%93-Website-Design-System-2026?node-id=81-2305&m=dev)

## 1. 읽는 법

| 표시 | 뜻 |
|---|---|
| **[확정]** | Branding 프레임에 명시된 값 |
| **[파생]** | 프레임에 없어 이 문서가 정한 값·규칙. 디자이너 확인 전까지 잠정 |
| **[시안]** | 홈페이지 시안(`Home · Desktop · 1440`, `26:30`)에서 관찰한 값 |

값이 서로 다르면 **[확정] > [파생] > [시안]** 순으로 따른다. Brand Foundations 페이지의 `Old reference` 이미지(#ACE38A, SK-Modernist)는 폐기된 자료이며 값을 가져오지 않는다.

## 2. 컬러

### 2.1 브랜드 컬러 [확정]

| 이름 | 값 |
|---|---|
| **ELCA New Green** | `#BCFF92` |
| **ELCA Black** | `#171717` |

### 2.2 보조 컬러 [파생]

| 이름 | 값 | 용도 | 근거 |
|---|---|---|---|
| White | `#FFFFFF` | 페이지·카드 배경, 검정 위 텍스트 | [시안] |
| Gray text | `#525252` | 밝은 배경 위 보조 텍스트 | [시안] |
| Gray on dark | `#B9C1CA` | 검정 배경 위 보조 텍스트 | [시안]. 이전 네이비 팔레트에서 남은 청회색이라 확인 필요 |
| Divider | `#E3E8E5` | 장식용 구분선 | [시안] |
| Danger / Danger on dark | `#B42318` / `#FDA29B` | 폼 에러 | 기능 색. 브랜드 색 아님 |

네이비(`#17324D`), 틸(`#406A72`), 테라코타(`#B85B35`)는 브랜드 컬러가 아니다.

### 2.3 대비 (WCAG 2.x 상대 휘도 공식으로 계산)

| 전경 / 배경 | 대비 | 판정 |
|---|---|---|
| Black / White | 17.93 | AA ✅ |
| Black / Green | 15.24 | AA ✅ |
| Green / Black | 15.24 | AA ✅ |
| **Green / White** | **1.18** | **❌ 텍스트·아이콘·선 모두 불가** |
| **White / Green** | **1.18** | **❌** |
| Gray text / White | 7.81 | AA ✅ |
| Gray text / Green | 6.64 | AA ✅ |
| **Gray text / Black** | **2.29** | **❌** |
| Gray on dark / Black | 9.85 | AA ✅ |
| Divider / White | 1.24 | 장식 한정 |
| Danger / White | 6.57 | AA ✅ |
| Danger on dark / Black | 9.24 | AA ✅ |

### 2.4 사용 규칙 [파생]

1. **Green은 면(fill)으로 쓴다.** 그 위의 글자·아이콘은 항상 Black.
2. **Green 글자는 Black 배경 위에서만** 쓴다. 흰 배경의 링크·eyebrow·아이콘·focus ring은 Black.
3. Green은 주요 CTA와 소수의 강조 요소(예: pre-footer CTA 패널)에만 쓴다. 기본 화면은 White 배경 + Black 타이포.
4. **Green 면 위에 Green 버튼을 두지 않는다.** 경계가 사라진다. Black 버튼이나 White + Black 테두리 버튼을 쓴다.
5. Focus ring: 밝은 배경·Green 위에서는 Black, Black·사진 위에서는 White.
6. 사진 위 오버레이는 Black 0.72 이상, 글자는 White. 흰 사진 최악 조건에서 White 7.12다. 0.6은 4.69로 여유가 적고, 0.4는 2.55로 미달이다. Green 글자는 0.72에서 6.05다.

## 3. 타이포그래피

### 3.1 브랜드 서체 [확정]

**Montserrat**, **Open Sans**, **DM Sans**. 프레임은 Montserrat를 Bold로 가장 크게, 나머지 둘을 Regular로 보여주며 **서체별 역할은 지정하지 않는다.**

### 3.2 역할 [파생]

| 역할 | 서체 | 근거 |
|---|---|---|
| Display, H1–H4, 로고 워드마크 | **Montserrat** (700, 800) | 프레임의 위계. ⚠️ 시안 제목은 대부분 DM Sans |
| 본문, UI(버튼·내비·폼·라벨) | **DM Sans** (400, 500, 600, 700) | [시안]의 실제 사용 |
| 예비 | Open Sans | 사용처가 없어 로드하지 않는다 |
| 한글 | Noto Sans KR | 세 서체 모두 한글 글리프가 없다 |

- 폰트 스택: heading `Montserrat, "Noto Sans KR", sans-serif` / body `DM Sans, "Noto Sans KR", sans-serif`. `ko` 본문은 `Noto Sans KR`을 앞에 둔다 ([02](02-design-system.md) §3의 방식 유지).
- 이 세 서체와 Noto Sans KR 외의 서체는 쓰지 않는다. 시안의 Poppins(Hero 제목), Helvetica Neue(FAQ 제목)는 따르지 않는다.
- 크기·행간·자간 스케일은 [02](02-design-system.md) §3을 유지한다. Montserrat는 Manrope보다 글자 폭이 넓으므로 전환 시 제목 줄바꿈을 EN/KO 모두 확인한다.

## 4. 로고와 이름

- 표기: **ELCA**, 정식 명칭 **Entrepreneurial Leadership Canada**.
- **공식 새 로고는 아직 없다.** Figma의 `Updated Logo` 항목은 제목만 있고 비어 있다. `Logo` 항목의 브래킷형 워드마크는 기존 로고다.
- [파생] 새 파일을 받기 전까지 텍스트 워드마크 `ELCA.`를 유지한다. 밝은 배경에서는 글자와 마침표 모두 Black, Black 배경에서는 글자 White + 마침표 Green.
- 로고를 임의로 다시 그리거나 변형하지 않는다.

## 5. 비주얼 방향 [시안]

Branding 프레임에는 형태 규칙이 없다. 아래는 홈페이지 시안에서 가져온 것으로 시안이 바뀌면 함께 바뀐다.

| 요소 | 시안 | 적용값 [파생] |
|---|---|---|
| 버튼 | pill(radius 100px), 높이 44px, 좌우 20px, DM Sans 600 14px | 동일 |
| Primary 버튼 | Green + Black 글자 | 동일 |
| Secondary 버튼 | White + 1px Black 테두리 | 동일 |
| Dark 버튼 | Black + White 글자 | 동일 |
| 카드 radius | 24–28px 혼재 | 24px |
| 카드 테두리 | 1px Black (후기, Get involved) | 동일. 통계·프로그램 카드는 테두리 없음 |
| Header | 떠 있는 pill형 흰 바 + 작은 그림자 | 동일 |
| Footer | Black 배경, Green Subscribe 버튼 | 동일 |
| Pre-footer CTA | radius 24px Green 패널 | 동일 (§2.4-4 적용) |

전체 인상은 **넓은 흰 여백, 사진 중심, 간결한 검정 타이포, 초록 강조**다. 실제 커뮤니티 활동 사진을 쓰는 [02](02-design-system.md) §1의 방향은 유지한다.

## 6. 코드 전환 기준 (미적용)

시각 결정은 `app/globals.css`, `lib/fonts.ts`, `components/ui/*`에 둔다. 토큰 값만 바꾸면 대비가 깨지므로 **역할을 함께 옮긴다.**

| 현재 | 전환 | 주의 |
|---|---|---|
| `primary` #17324D (CTA·Footer·텍스트) | Black. 주요 CTA는 Green 면으로 분리 | `Button`의 `primary` variant 재정의 |
| `primary-hover`, `primary-deep` | Black 계열로 재정의 | 값 미정 |
| `secondary` #406A72 (링크·배지·focus) | 제거하고 Black으로 | `text-secondary` 사용처를 함께 수정 |
| `accent` #B85B35 + 흰 글자 | Green + **Black 글자** | `on-primary`(흰색)를 그대로 쓰면 1.18 |
| `accent-strong` (강조 텍스트) | Black | Green 글자로 바꾸지 않는다 |
| `background` #F9FAF8, `text` #17232B, `muted` #65727C | White, Black, Gray text | |
| `overlay` rgb(23 35 43 / 0.72) | rgb(23 23 23 / 0.72) | |
| Manrope / Inter | Montserrat / DM Sans | `lib/fonts.ts`, `--font-heading`, `--font-body` |
| `radius-button` 6px, `radius-card` 8px | pill, 24px | |
| `components/layout/Logo.tsx` 마침표 `text-accent` | §4 색 규칙 | |

전환할 때 [02](02-design-system.md)의 토큰 표와 대비 검증 표도 함께 갱신한다.

## 7. 디자이너 확인 필요

| # | 항목 | 현재 처리 |
|---|---|---|
| B1 | 제목 서체: 프레임은 Montserrat 강조, 시안 제목은 DM Sans(Hero는 Poppins, FAQ는 Helvetica Neue) | 웹은 DM Sans만 사용 (D33) |
| B2 | Open Sans의 역할 | 사용 안 함 |
| B3 | Green 값: 프레임 `#BCFF92`, 시안 `#CCFA78` | 웹은 시안 `#CCFA78` (D33) |
| B4 | Black 값: 프레임 `#171717`, 시안은 `#282828` 혼용 | 웹은 텍스트·버튼 `#282828`, 외곽선·아바타 `#171717` (D33) |
| B5 | ELCA Black 견본의 라벨이 `#BCFF92`로 적혀 있음 (칠은 `#171717`) | 칠 값을 사용 |
| B6 | 시안 Hero 오버레이 0.4는 AA 미달 | 0.72 (마스터 컴포넌트 값) |
| B7 | 시안 pre-footer CTA의 Green `Donate` 버튼이 Green 패널에 묻힘 | 시안대로 구현(텍스트 버튼처럼 보임). 디자이너 확인 필요 |
| B8 | 새 로고 파일 없음. 시안 Header 워드마크는 이전 네이비·테라코타 | 텍스트 `ELCA.` 한 가지 색(ink / 흰색) |
| B9 | 한글 서체, 보조 회색, hover·disabled 색 미정의 | 09 문서 §2, §7 |
| B10 | 웹 시안의 DM Sans가 Google Fonts DM Sans보다 약간 좁게 렌더링됨 (Footer 소개 문장이 1줄 → 2줄) | 허용 오차로 둠 |
