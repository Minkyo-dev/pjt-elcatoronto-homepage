# 09. 디자인 컨벤션 (Design Conventions)

- 상태: **적용 중**. 홈(`/`), Header, Footer에 반영했고, 나머지 페이지는 순서대로 전환한다.
- 작성일: 2026-11-30
- 기준 시안: Figma *ELCA – Website Design System 2026*의 [Home · Desktop · 1440 (`26:30`)](https://www.figma.com/design/VAkjcHnlDZpzDVJ5tp78ny/ELCA-%E2%80%93-Website-Design-System-2026?node-id=26-30&m=dev)
- 관련 문서: 브랜드 기준 [08](08-branding.md), 이전 토큰 기록 [02](02-design-system.md), 레이아웃 [03](03-layout-and-components.md)

모든 화면은 이 문서의 토큰과 컴포넌트로 다시 만든다. 새 페이지를 작업할 때는 §9 체크리스트를 따른다.

## 1. 기준과 우선순위

1. **Figma 페이지 시안**이 기준이다. 간격, 크기, 문구, 이미지를 그대로 옮긴다.
2. 시안 안에서 인스턴스가 마스터 컴포넌트를 덮어써서 시스템 밖 값을 쓰면 **마스터 컴포넌트 값**을 쓴다. 시스템 밖 값은 추가 서체, 접근성 미달 값, 이전 팔레트(네이비·테라코타)를 말한다.
   - 예: 홈 Hero 제목의 Poppins → DM Sans ExtraBold, Hero 오버레이 0.4 → 0.72, FAQ 제목의 Helvetica Neue → DM Sans Bold, 헤더 로고의 네이비·테라코타 → ink.
3. 시안 안의 1–2px 차이(같은 역할인데 radius 24/25, 행간 46/48 등)는 토큰 하나로 정규화한다.
4. 시안에 없는 상태(hover, 모바일, 열린 메뉴 등)는 이 문서의 규칙으로 채운다.
5. 시안과 [08 브랜드 기준](08-branding.md)의 값이 다르면, 웹사이트는 **시안 값**을 쓰고 08 문서 §7에 기록한다 (Decision D33).

## 2. 토큰 (`app/globals.css`)

시각 값은 `app/globals.css`의 `@theme`와 `components/ui/*`에만 둔다. 나머지 코드는 아래 토큰의 Tailwind 유틸리티만 쓴다.

### 2.1 컬러

| 토큰 | 값 | 용도 |
|---|---|---|
| `brand` | `#CCFA78` | ELCA 그린. Accent 버튼, Pre-footer 패널, 사진 위 eyebrow |
| `ink` | `#282828` | 기본 텍스트, Primary(어두운) 버튼, Footer 배경, 아이콘 |
| `ink-strong` | `#171717` | 카드 외곽선, FAQ 구분선, 아바타, 그린 위 텍스트, focus ring |
| `ink-muted` | `#525252` | 보조 텍스트, 본문 단락, FAQ 질문 |
| `surface` | `#FFFFFF` | 페이지·카드 배경 |
| `line` | `#E3E8E5` | 장식용 구분선, hover 배경, 연한 카드 외곽선(DON-02) |
| `surface-muted` | `#F2F2F2` | 멘토 직무 칩, 아이콘 타일(DON-02), 선택지 hover |
| `hairline` | `rgb(0 0 0 / 0.12)` | Header 외곽선, 드롭다운 외곽선 |
| `on-dark` / `on-dark-muted` | `#FFFFFF` / `#B9C1CA` | 어두운 배경 위 텍스트 / 보조 텍스트 |
| `on-dark-line` / `on-dark-field` | 흰색 30% / 50% | Footer 하단 구분선 / 밑줄 입력창 |
| `overlay` | `rgb(23 35 43 / 0.72)` | 사진 Hero 위 오버레이 |
| `danger` / `danger-on-dark` | `#B42318` / `#FDA29B` | 폼 에러 |

대비(WCAG 2.x): ink/surface 14.7, ink-muted/surface 7.8, ink/brand 12.3, ink-strong/brand 15.0, on-dark-muted/ink 8.1, 흰 사진 위 overlay 0.72에서 흰 글자 6.4. **brand 위 글자는 항상 ink 계열**이다. brand와 흰색의 조합(1.2)은 쓰지 않는다.

### 2.2 타이포그래피

서체는 **DM Sans** 하나이고, 한글은 Noto Sans KR로 대체된다. `ko`에서는 Noto Sans KR이 먼저 온다. DM Sans 광학 크기는 모든 크기에서 `opsz 40`으로 고정한다(`body`의 `font-variation-settings`). Figma 렌더링과 폭이 맞는 설정이다. `font-optical-sizing: auto`는 작은 글자(14px 라벨)를 3–7% 넓게, `opsz 14` 고정은 제목을 약 8% 넓게 그린다.

| 토큰 (유틸리티) | 데스크톱 | 모바일 | 굵기 | 쓰임 |
|---|---|---|---|---|
| `text-display` | 60/66, -0.03em | 36 | 800 | Hero 제목 |
| `text-h2` | 40/46, -0.02em | 28 | 700 | 섹션 제목, Pre-footer 제목 |
| `text-stat` | 48/58 | 40 | 800 | 통계 숫자, Footer 로고 |
| `text-card-title` | 28/34 | 24 | 400 | Get involved 카드 제목 |
| `text-h3` | 24/29 | 24 | 700 / 400 | 카드 제목, 연혁 제목, 팀 이름. 외곽선 카드 제목은 400 + `tracking-card`(-0.02em) |
| `text-year` | 30/30 | 30 | 600 | 연혁 연도 |
| `text-lead` | 18/28 | 18 | 400 | Hero 본문, 소개 단락, 후기 인용 |
| `text-base` | 16/24 | 16 | 400 | 본문, 섹션 intro |
| `text-sm` | 14/20 | 14 | 500–600 | 버튼, 내비, 라벨, FAQ |
| `text-eyebrow` | 13/18, 0.06em | 13 | 600 | Hero eyebrow. 대문자 변환 없음 |
| `text-photo-lg` / `text-photo` | 48/62 · 30/34 | 같음 | 700 | 이벤트 사진 카드 제목(대표 / 목록). 시안의 Manrope는 DM Sans로 바꿨다 |
| `text-meta` · `text-2xs` · `text-3xs` | 13/17 · 11/15 · 10/14 | 같음 | 400–700 | 이벤트 사진 카드의 날짜·장소·시간대(EVT-04) |

- 시안의 제목은 Title Case(`Find Support for Your Next Step`)다. 영문 문구는 시안 표기를 따른다.
- `ko`는 제목 자간을 -0.01em으로 완화하고 `word-break: keep-all`을 쓴다.

### 2.3 레이아웃·간격·형태

| 항목 | 값 |
|---|---|
| 콘텐츠 폭 | 1440 화면에서 1184px. `container-page`(최대 1280, 좌우 20/32/48px) |
| Header | 위 16px, 높이 64px, 폭은 컨테이너 + 좌우 16px(1216px). 흐름에서 80px(`h-header`) 차지 |
| 섹션 세로 패딩 | `Section space`(위·아래)와 `spaceBottom`(아래만 다를 때): 40 · 48 · 64 · 96(기본) · 115 · 135. 한 프레임에만 있는 값: 위 112·아래 38(CON-03), 아래 58(ABT-02 고정 600px), 아래 112(HOM-08 후기 트랙 아래 16px 여유). 값은 Figma 데스크톱 px이고 모바일은 축소된다. Figma 프레임이 고정 높이면 남는 아래 여백을 `spaceBottom`으로 맞춘다 |
| 제목 → 내용 간격 | `SectionHeading spacing`: 40(기본) · 32 · 24 · 0 |
| 카드 간격 | 24px (`gap-6`) |
| radius | 버튼 pill(`rounded-button`) · 행 안 버튼 6px(`rounded-control`) · 카드 25px(`rounded-card`) · 큰 카드·About Hero 사진 28px(`rounded-card-lg`) · 팀 사진 카드 20px(`rounded-portrait`) · 패널·단일 Hero 사진·이벤트 사진 카드 24px(`rounded-panel`) · 정사각 Hero 사진 32px(`rounded-photo`, MTR-01) · 이미지·정보 박스 8px(`rounded-media`) · 드롭다운 16px(`rounded-menu`). 선택 토글(DON-05)은 각진 모서리 |
| 그림자 | `shadow-float` 하나만. Header, 드롭다운, 플로팅 버튼에 쓴다 |
| 외곽선 | 강조 카드는 1px `ink-strong`. 그 외 카드는 외곽선과 배경 없이 흰 바탕에 놓인다 |

### 2.4 레거시 별칭 (삭제 예정)

`primary`, `secondary`, `accent`, `accent-strong`, `background`, `text`, `muted`, `on-primary`, `on-primary-muted`, `border`, `border-strong`, `primary-hover`, `primary-deep`는 아직 전환하지 않은 페이지를 위해 새 팔레트 값으로 연결해 두었다. **새 코드에서는 쓰지 않는다.** 페이지를 전환할 때 해당 파일에서 별칭을 새 토큰으로 바꾸고, 참조가 0이 되면 `globals.css`에서 삭제한다.

## 3. 컴포넌트 계층

| 위치 | 역할 | 규칙 |
|---|---|---|
| `components/ui` | 프리미티브 (Button, Card, AssetIcon, ArrowCircle, Accordion, Avatar, Input, Scroller, ImageFrame, RichText 등) | 시각 값을 가질 수 있는 유일한 컴포넌트 폴더. `[1.375rem]` 같은 임의값도 여기서만 허용한다 |
| `components/layout` | Header, Footer, Section, Container, Logo, 내비게이션 | 모든 페이지 공용. `app/[locale]/layout.tsx`에서 한 번만 렌더 |
| `components/sections` | 여러 페이지에서 쓰는 섹션 블록 (SectionHeading, SplitHero, SplitIntro, MediaFeature, CardGrid, StatGrid, HistoryTimeline, TeamGrid, TestimonialScroller, GetInvolvedCards, FAQSection, CtaPanel 등) | 도메인 View 타입을 props로 받는다. 토큰 유틸리티만 쓴다 |
| `components/pages/<page>` | 한 페이지에서만 쓰는 블록 (예: HeroCarousel) | 두 번째 페이지에서 필요해지면 `sections`로 올린다 |
| `app/[locale]/**/page.tsx` | 데이터 조회 + 섹션 조립 | 스타일 클래스는 최소화하고 컴포넌트 props로 표현한다 |

### 3.1 공용 프리미티브

| 컴포넌트 | 시안 대응 | 사용법 |
|---|---|---|
| `Button` | Button / Unified | `variant`: `primary`(어두움) · `secondary`(흰 바탕 + 외곽선) · `accent`(그린) · `inverse` · `on-dark` · `ghost`. 높이 44, 좌우 20, 14px 600. `shape`: `pill`(기본) · `rounded`(6px, 목록 행 안 버튼 RPT-02). 내부 경로는 locale Link로 자동 처리 |
| `Card` | 카드 표면 | `outlined`: `true`(ink-strong, HOM-08) · `'ink'`(ABT-02) · `'subtle'`(`line`, DON-02). 고정 높이 카드에서 Figma 선이 레이아웃을 차지하지 않으면 `ring-1 ring-inset`으로 그린다(MSP-08 후기).  `size`: `"sm"`(8px) / `"md"`(25px) / `"lg"`(28px, 패딩 없음, 미디어 클리핑). `padding="md"`(24) / `"lg"`(36×32) |
| `ImageFrame` | 고정 비율 이미지 | `ratio`, `radius`(`media` 8 · `panel` 24 · `card` 25 · `card-lg` 28 · `photo` 32 · `none`) |
| `AssetIcon` | Figma에서 내보낸 아이콘 | `public/icons/*.svg`를 `ICON_ASSETS`에 등록하고 이름으로 쓴다. 다시 그리지 않는다 |
| `ArrowCircle` | 카드 우상단 `›` 원형 | 카드 전체가 링크일 때 쓰는 장식 |
| `Accordion` | FAQ | `<details>` 기반. 위·아래 `ink-strong` 구분선, +/− 아이콘 |
| `Tabs` | Reports / Type 탭 | 탭 46px(위아래 12 + 2px 밑줄)이 목록의 `ink` 1px 아래 테두리 위에 놓인다(합계 47). 음수 margin을 쓰지 않아 세로 스크롤바가 생기지 않고, 좁은 화면의 가로 스크롤바는 숨긴다 |
| `Avatar` | 이니셜 원 | 흰 이니셜, 48px(`lg` 64px). `tone` `strong`(ink-strong, HOM-08) / `ink`(MSP-08, MTR-03) |
| `Input` / `Select` / `Textarea` `variant` | 입력창 | `boxed`(기본) · `underline`(흰 바탕 44px 밑줄, DON-05) · `line`(높이 32 얇은 밑줄, 좌우 여백 없음, EVT-08·CON-03) · `underline-dark`(Footer 뉴스레터, Input만) |
| `FormField` | 라벨 + 입력 + 도움말 + 에러 | `labelStyle`: `sm`(14 bold, 기본) · `lg`(18 bold, DON-05) · `quiet`(18 regular 회색, EVT-08) · `quiet-bold`(18 semibold 회색, CON-03). `hintPosition="below"`는 글자 수를 입력 아래 오른쪽에 둔다. `ChoiceGroup`은 같은 값을 `legendStyle`로 받는다 |
| `FormFeedback` | 폼 결과 안내 | 항상 있는 live region. 비어 있으면 `absolute`로 빠져 폼 간격을 늘리지 않는다 |
| `Scroller controls="sides"` | 후기 가로 스크롤 (HOM-08-02) | 스크롤바를 숨기고 목록 좌우 가장자리 가운데에 이동 버튼(44px 원, `shadow-float`)을 둔다. 끝에 닿은 쪽 버튼은 숨기고 focus는 반대쪽 버튼으로 옮긴다. 기본값 `"top"`은 목록 위 우측 버튼 + 스크롤바 |

### 3.2 섹션 블록

| 컴포넌트 | 시안 대응 | 사용법 |
|---|---|---|
| `SplitHero` | ABT-01, RPT-01, MSP-01, MTR-01, DON-01, CON-01 | 다크 Hero(헤더 아래까지 확장, 데스크톱 616px). 사진 2장이면 세로로 쌓고(ABT), 1장이면 `photoShape`(`landscape` 400×360 · `landscape-short` 400×336 · `square` 400×400), 없으면 문구가 컨테이너 전체 폭(RPT). 본문은 `\n` 줄바꿈을 지킨다. 페이지의 h1 |
| `SplitIntro` | ABT-02 상단 | 제목 왼쪽(500) + 단락 오른쪽 |
| `MediaFeature` | HOM-03 | 16:9 이미지 + 제목·단락 |
| `CardGrid` | HOM-05, ABT-02, DON-02 | `variant`: `plain`(외곽선 없음) / `outlined`(외곽선, 18px 본문) / `tile`(연한 외곽선, 8px, 48px 회색 아이콘 타일). `icons`는 카드 순서대로 붙는 Figma 아이콘 |
| `StatGrid` | HOM-04 | 아이콘·라벨·숫자. `icons`는 순서대로 |
| `HistoryTimeline` | ABT-04 | 연도 열 + 제목·설명, 행 구분선 |
| `TeamGrid` | ABT-06 | 사진 카드. 사진이 없으면 이니셜 |
| `RuledFeatureGrid` | MSP-02 | 카드 없이 2열. 진한 구분선 오른쪽 끝에 아이콘, 24px regular 제목 |
| `CheckList` | MSP-04 | 체크 아이콘 + 18px 회색 문장, 행마다 아래 구분선 |
| `SplitColumns` | MSP-04/05/09, CON-03 | 왼쪽 제목 열(368 · 600) + 오른쪽 내용 열(776 · 696 · 584)을 양 끝에 붙인다. 1024px 아래에서 쌓인다 |
| `StepList` | MSP-05 | 세로 타임라인. 두 자리 번호, 번호 아래 연한 세로선, 제목·설명·기간 |
| `FactList` | MSP-06, MSP-09 | 라벨/값 박스(외곽선, 8px). `layout` `row`(4열) / `stack`, `emphasis` `lead`(18 bold) / `base`(16 semibold) |
| `TestimonialCard` | HOM-08, MSP-08 | `size` `md`(25px) / `sm`(8px) |
| `MentorCard` | MTR-03 | 이니셜 64px, 이름(누르면 프로필 대화상자), 회사·직무 회색 칩, `• 지역`, `Mentoring:` 전문 분야 |
| `CTASection` | MTR-04 | 흰 배경 한 줄 CTA: 왼쪽 제목·본문, 오른쪽 버튼 |
| `EventPhotoCard` | EVT-02, EVT-04, 지난 행사 | 사진 전체 + 어두운 그라디언트 + 흰 캡션(제목, 방식·장소, 날짜·시간·시간대). `size` `lg`(1184×400) / `md`(379×500). 제목 링크가 카드 전체를 덮는다 |
| `CtaPanel` | GLB-03, ABT-09 · 제목 40/48, 자간 0, 1440에서 글 912 + 그림 360 | 페이지 마지막 그린 패널. **푸터가 아니라 각 페이지가 렌더한다.** 기본은 `siteSettings.preFooterCta`(`id="prefooter"`, `cid="GLB-03"`). 페이지 전용 CTA가 있으면 그것으로 바꾸고, 버튼 색은 `variants`로 정한다 |

### 3.3 클래스 충돌 금지

`lib/utils/cn.ts`는 클래스를 이어 붙이기만 하고 **충돌을 병합하지 않는다.** 컴포넌트의 기본 클래스와 같은 속성(margin, display, font-size, color)을 `className`으로 덮어쓰면 CSS 순서에 따라 무시될 수 있다.

- 바뀌는 속성은 **prop으로 노출한다** (`Section space`, `SectionHeading spacing`, `RichText size`, `Card size`, `Button variant`).
- `className`은 위치·폭 같은 **추가** 속성에만 쓴다.
- 토글할 표시 상태는 감싸는 요소에 둔다 (예: Accordion의 `<span className="hidden group-open:block">`).

## 4. 에셋

- Figma의 이미지·아이콘은 `get_design_context`가 준 원본을 내려받아 쓴다. 다시 그리거나 비슷한 lucide 아이콘으로 바꾸지 않는다.
- 아이콘: `public/icons/<name>.svg` → `AssetIcon` 등록. Figma 박스 안에서 위치가 어긋난 아이콘은 `box` 오프셋으로 원본 배치를 지킨다.
- 사진: `public/images/<page>/<name>.<ext>`. 데이터로 바뀔 수 있는 사진(Hero, 카드 이미지)은 `data/mock/images.ts`의 `designImages`에 alt(EN/KO)와 함께 등록하고 데이터로 넘긴다.
- 일러스트: `public/images/illustrations/`. 장식이면 `alt=""`.
- `next/image`를 쓴다. SVG는 `unoptimized`.

## 5. 반응형 (시안은 데스크톱 1440만 있음)

| 구간 | 규칙 |
|---|---|
| ≥1024 (`lg`) | 시안 그대로. 1280–1440에서도 콘텐츠 폭은 최대 1184 |
| 640–1023 (`sm`) | 3열 카드 → 2열(후기는 가로 스크롤 유지), 2단 레이아웃 → 세로 쌓기, 섹션 패딩 72 |
| <640 | 1열(통계만 2열), 섹션 패딩 56, Header는 로고 + 메뉴 버튼, Pre-footer 패널 여백 16 |

- 글자 크기는 `clamp()` 토큰으로 자동 축소한다. 화면별로 크기를 따로 지정하지 않는다.
- 가로 스크롤이 생기지 않아야 한다 (375/768/1440에서 확인).

## 6. 데이터

- **Sanity에서 오는 데이터(통계, 후기, 이벤트, 멘토 등)의 스키마·쿼리·Repository는 바꾸지 않는다.** 디자인 작업은 View 타입을 받아 표시하는 쪽만 고친다.
- 시안 문구는 페이지 카피(`data/mock/pages/*`, `site-settings`, `faq`)에 EN/KO로 반영한다. 한국어는 시안 영문을 기준으로 번역한다.
- 데이터에 없는 시각 요소(예: 통계 아이콘)는 컴포넌트 props로 순서대로 붙인다. 스키마에 필드를 추가하지 않는다.
- 새 디자인의 컴포넌트는 `isSample`/`needsReview` 배지를 표시하지 않는다. 플래그는 데이터에 남아 편집자 검수용으로 쓰인다 (Decision D34).

## 7. 상호작용·접근성

- hover: 시안에 없으므로 색을 약하게 바꾸거나 밑줄을 넣는다. 레이아웃을 움직이지 않는다.
- focus: 2px `ink-strong` outline, 어두운 배경(`.on-dark`)에서는 흰색.
- 캐러셀: 시안에 일시정지 버튼이 없으므로 **자동 재생하지 않는다**. 점 버튼(44px 터치 영역)으로만 넘긴다 (Decision D35).
- 카드 전체 링크: 제목 `<Link>`에 `after:absolute after:inset-0`을 두어 카드 전체를 클릭 영역으로 만든다. 장식 화살표는 `aria-hidden`.
- 시각적으로 숨긴 라벨: 시안이 라벨 대신 제목을 보여 주면 `FormField hideLabel`로 라벨을 스크린리더용으로 남긴다.

## 8. 전환 현황

| 화면 | 상태 |
|---|---|
| Header (GLB-01/02), Footer (GLB-04/05), CtaPanel (GLB-03), Floating (GLB-06 색상만) | ✅ 새 디자인 |
| Home `/` | ✅ 시안 `26:30` |
| About `/about` | ✅ 시안 `41:2809` |
| Reports `/about/reports` | ✅ 시안 `62:183` |
| Mentorship `/get-involved/mentorship` | ✅ 시안 `63:482` |
| Mentors `/get-involved/mentors` | ✅ 시안 `64:1502` (공용 CtaPanel 없음) |
| Donate `/get-involved/donate` | ✅ 시안 `65:3131` |
| Events & News `/events-news` | ✅ 시안 `67:4130` |
| Contact `/contact` | ✅ 시안 `68:5828` |
| Event / News 상세 | ⏳ 레이아웃은 이전 그대로이고 새 토큰 색·서체·radius만 적용됨. 마지막에 공용 CtaPanel(GLB-03) |

## 9. 페이지 전환 체크리스트

1. Figma 프레임의 섹션별 `get_design_context`와 스크린샷을 받는다. 에셋은 §4대로 내려받는다.
2. 기존 `ui`/`layout`/`sections` 컴포넌트로 표현할 수 있는지 먼저 찾는다. 필요하면 prop을 추가하고, 같은 마크업을 페이지에 복사하지 않는다.
3. 새 시각 값이 필요하면 `globals.css`에 토큰으로 추가하고 이 문서 §2에 적는다.
4. 페이지 카피를 EN/KO로 반영하고, Sanity 데이터 연결은 그대로 둔다.
5. 1440에서 섹션 시작 y좌표와 높이를 Figma 프레임과 비교한다 (허용: 폰트 렌더링 차이로 인한 줄바꿈 몇 px).
6. 375/768/1440, `en`/`ko` 스크린샷을 확인하고 가로 넘침이 없는지 본다.
7. 레거시 토큰 별칭을 새 토큰으로 바꾼다.
8. `docs/component-ids.md`, E2E 테스트, 이 문서 §8을 갱신한다.
9. `npm run typecheck && npm run lint && npm run test && npm run test:e2e`.

> **빌드 캐시 주의:** `globals.css`의 `@theme` 값을 바꾼 뒤 프로덕션 빌드(또는 `test:e2e`) 화면에 이전 색·서체가 보이면, `.next/` 캐시가 옛 토큰을 재사용한 것이다. 이때는 `rm -rf .next` 후 다시 빌드한다. 2026-11-30 홈 전환 중 실제로 발생했다. 이 작업 중에는 `next dev`가 함께 실행되고 있었다.
