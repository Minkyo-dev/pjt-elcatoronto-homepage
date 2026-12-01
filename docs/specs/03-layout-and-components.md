# 03. 공통 레이아웃과 컴포넌트 (Layout & Components)

> 시각 스타일은 [02-design-system.md](02-design-system.md)의 토큰을 따르며 디자이너 작업물에 따라 변경될 수 있다. 이 문서는 **구조와 동작(behavior), 접근성 계약**을 정의하며, 이는 디자인이 바뀌어도 유지한다.

## 1. Header

> 시각 규칙은 [09-design-conventions.md](09-design-conventions.md)를 따른다 (Figma GLB-01, `26:31`).

- 콘텐츠 위에 떠 있는 **pill 형태 바**: 위 16px, 높이 64px, 흰 바탕, `hairline` 외곽선, `shadow-float`, 1440에서 폭 1216px. **sticky 아님.**
- 헤더는 흐름에서 80px(`h-header`)를 차지한다. 첫 섹션이 사진 Hero이면 `-mt-header`로 헤더 아래까지 끌어올린다(홈).
- 맨 앞에 Skip link("Skip to content" / "본문으로 건너뛰기") → `<main id="main">`.

### Desktop (≥1024px)
```
[ELCA 로고]   Home  About ELCA ▾  Get Involved ▾  Events & News  Contact Us     EN | KO   [Donate]
```
| 메뉴 | 하위 항목 |
|---|---|
| About ELCA | About ELCA (`/about`), Reports (`/about/reports`) |
| Get Involved | Mentorship, Mentors, Donate |

- Dropdown 트리거는 `<button aria-expanded aria-controls>`. **hover만으로 열지 않는다**(터치와 일관성).
- 키보드: Enter/Space로 열기, ↓/↑로 항목 이동, Esc로 닫고 트리거로 focus 복귀, Tab으로 패널을 벗어나면 닫힘.
- 패널 외부 클릭 시 닫힘. 한 번에 하나의 Dropdown만 열림.
- 메뉴 항목은 14px 600 `ink`, 패딩 12px. 드롭다운 화살표는 Figma 아이콘(`AssetIcon chevronDown`).
- 현재 페이지 링크(하위 항목 포함)는 `aria-current="page"` + 밑줄. 하위 항목이 현재 페이지면 상위 트리거에도 활성 표시.
- `Donate` 버튼은 `accent` variant(그린) → `/get-involved/donate`.

### Mobile/Tablet (<1024px)
```
[ELCA 로고]                                   [☰]
```
- 햄버거 `<button aria-expanded aria-controls aria-label="Open menu">` → 오른쪽에서 전체 높이 **Drawer**.
- Drawer: focus trap, Esc·닫기 버튼·배경 클릭으로 닫힘, 닫히면 햄버거로 focus 복귀, 열린 동안 body 스크롤 잠금.
- 하위 메뉴는 Accordion 형태로 펼침. 하단에 LanguageSwitcher와 Donate 버튼.
- 라우트 이동 시 Drawer 자동 닫힘.

### LanguageSwitcher
- `EN | KO` 두 링크(시안처럼 같은 색). 현재 로케일은 `aria-current="true"`, 각 링크에 `lang`, `hreflang` 지정.
- 현재 경로와 쿼리스트링을 유지하고 로케일만 교체.

## 2. Footer

```
┌──────────── Pre-footer CTA (흰 바탕 위 그린 패널, radius 24, 여백 32) ─────────────┐
│  제목(40) + 설명(18)                                          [일러스트 360×260] │
│  [Explore Mentorship(secondary)] [Donate(accent)]                                 │
├────────────────────────── Footer (ink 배경, 4열) ─────────────────────────────────┤
│ Brand (480)              │ Explore (160) │ Get Involved (160) │ Contact Us (240)   │
│ ELCA. (48)               │ Home          │ Mentorship         │ info@elcatoronto…  │
│ 단체명 / 소개             │ About ELCA    │ Mentors            │ f   in             │
│ Stay in the Loop         │ Reports       │ Donate             │                    │
│ [이메일 ____] [Subscribe] │ Events & News │                    │                    │
│                          │ Contact Us    │                    │                    │
├──────────────────────────── Bottom bar (상단 흰색 30% 선) ─────────────────────────┤
│ © {현재 연도} ELCA. All rights reserved.                Privacy Policy (coming soon) │
└──────────────────────────────────────────────────────────────────────────────────────┘
```
- Figma GLB-03 `26:385`, GLB-04 `26:393`, GLB-05 `26:425`. 컴포넌트: `Footer`, `NewsletterForm`. 그린 CTA 패널(`CtaPanel`)은 Footer에 포함되지 않고 각 페이지 마지막에 렌더된다(D38). About은 공용 CTA 대신 재무 보고서 CTA를 쓰고, Mentors는 시안대로 CtaPanel 없이 Become a Mentor 줄(MTR-04)로 끝난다.
- 열 제목은 14px 600 `on-dark-muted`, 링크는 16px 흰색, 간격 12px. 4열 → tablet 2열 → mobile 1열.
- 설명 문구·연락처·SNS URL·CTA 문구·뉴스레터 제목은 `siteSettings`(mock)에서 온다.
- 각 링크 열은 `<nav aria-label>` + 제목(`h2`).
- SNS 링크는 시안대로 `f`, `in` 텍스트 + `aria-label`("ELCA on Facebook (opens in a new tab)"), `target="_blank" rel="noopener noreferrer"`.
- **Privacy Policy:** 페이지가 범위 밖이므로 Contact로 연결하고 "(준비 중 / Coming soon)" 텍스트를 함께 표시 (Decision D15).

### NewsletterForm (데모)
- 밑줄 입력창(`Input variant="underline-dark"`) + accent Subscribe 버튼. 화면에는 "Stay in the Loop" 제목이 보이고, `<label>`("Email address")은 스크린리더용으로 숨긴다(`FormField hideLabel`).
- zod 이메일 검증. 에러는 필드 아래 `aria-describedby`.
- 제출 성공 시에도 `FormStatus variant="demo"`: "This is a demo. No subscription was created." — **성공을 연상시키는 녹색·체크 아이콘을 쓰지 않는다.**

## 3. Floating UI

| 버튼 | 크기 | 동작 |
|---|---|---|
| Contact | 52px | `/contact` 링크, 항상 표시, `aria-label="Contact us"` |
| Back to Top | 44px | 스크롤 600px 초과 시 표시. 클릭 시 맨 위로 + `#main`의 첫 heading으로 focus 이동. reduced-motion이면 즉시 이동 |

- 위치: 오른쪽 아래 고정. `right: calc(16px + env(safe-area-inset-right))`, `bottom: calc(16px + env(safe-area-inset-bottom))`. 두 버튼은 세로로 쌓고 간격 12px.
- **오버레이가 열리면 숨김:** 전역 `OverlayProvider`가 열린 오버레이 수를 센다. Dialog, Drawer, Dropdown, Lightbox는 열릴 때 `register()`, 닫힐 때 `unregister()`. 카운트 > 0이면 Floating UI를 `hidden` 처리(포커스 불가).
- Contact 페이지에서는 Contact 버튼을 숨긴다.
- 스크롤 리스너는 `requestAnimationFrame`으로 스로틀.

## 4. 공통 컴포넌트 목록

> 새 디자인의 컴포넌트 계층과 사용 규칙은 [09-design-conventions.md](09-design-conventions.md) §3이 기준이다. 아래 표는 계약(동작) 위주의 목록이다.

### `components/ui` (도메인을 모르는 프리미티브)

| 컴포넌트 | 계약 |
|---|---|
| `Button` | variant: `primary`(어두움) / `secondary`(흰 바탕 + 외곽선) / `accent`(그린) / `ghost` / `inverse`(다크 배경 위 흰 버튼) / `on-dark`(다크 배경 위 외곽선); size: `md`(44px) / `lg`; pill. `href`가 있으면 로케일 인지 `Link`로 렌더링, 외부 URL이면 `<a>`. 아이콘 슬롯 |
| `Card` | 카드 표면. `outlined`, `size` `md`(25px, p-24) / `lg`(28px, 미디어 클리핑) |
| `AssetIcon` | Figma에서 내보낸 SVG 아이콘(`public/icons`) 레지스트리 |
| `ArrowCircle` | 카드 전체 링크를 나타내는 장식 `›` 원형 |
| `Badge` | variant: `neutral` / `category` / `sample` / `review` / `demo` |
| `Tabs` | WAI-ARIA Tabs 패턴(`role=tablist/tab/tabpanel`, ←/→/Home/End, roving tabindex). controlled/uncontrolled 모두 지원(URL 동기화용) |
| `Accordion` | `<details>/<summary>` 기반. 다중 열림 허용. `ink-strong` 구분선 + Figma +/− 아이콘 |
| `Dialog` | 네이티브 `<dialog>` + `showModal()`. 제목 `aria-labelledby`, Esc·닫기 버튼·backdrop 클릭으로 닫힘, 닫히면 트리거로 focus 복귀, body 스크롤 잠금, OverlayProvider 연동 |
| `Drawer` | Dialog와 동일한 계약, 측면 슬라이드 레이아웃 |
| `Input`, `Textarea`, `Select` | `border-strong` 테두리, 에러 상태 스타일, `aria-invalid`. `Input variant="underline-dark"`는 어두운 배경의 밑줄 입력창 |
| `FormField` | label, 필수 표시, 도움말, 에러 메시지를 묶고 `aria-describedby` 연결. `hideLabel`로 라벨을 스크린리더 전용으로 |
| `FormStatus` | variant: `demo` / `error`. `role="status"` 또는 `role="alert"` |
| `EmptyState` | 아이콘, 제목, 설명, 선택 액션 |
| `Avatar` | 이니셜 아바타(`ink-strong` 배경 + 흰 이니셜). `photo`가 있으면 이미지 |
| `Scroller` | 가로 스크롤 목록. `controls`: `top`(목록 위 버튼 + 스크롤바, 기본) / `sides`(좌우 가장자리 버튼, 스크롤바 숨김, 끝에 닿은 버튼 숨김) |

### `components/layout`
`Header`(pill), `DesktopNav`, `MobileNav`, `Footer`, `NewsletterForm`, `FloatingActions`, `OverlayProvider`, `LanguageSwitcher`, `Logo`, `Container`, `Section`(`space` `sm`/`md`/`lg`/`xl`, 배경 variant, `id`, `aria-labelledby`).

### `components/sections` (재사용 섹션, 도메인 ViewModel을 props로 받음)

| 컴포넌트 | 설명 |
|---|---|
| `Hero` | variant `typography`(큰 제목·설명·CTA, 장식 최소) / `photo`(전폭 사진 + `overlay` + 고대비 텍스트) |
| `HeroCarousel` | Home 전용(`components/pages/home`). 헤더 아래까지 확장, 점 버튼 이동, 자동 재생 없음(D35) |
| `MediaFeature` | 16:9 이미지 + 제목·본문 2단 |
| `SplitHero` | 다크 Hero + 사진 2장 (About) |
| `SplitIntro` | 제목 + 단락 2단 (About) |
| `CtaPanel` | 페이지 마지막 그린 CTA 패널. 기본은 사이트 공용 CTA |
| `SectionHeading` | eyebrow, 제목, 설명, 정렬, 우측 action, `spacing`(`md`/`sm`/`none`) |
| `CTASection` | 제목, 설명, 버튼 1–2개, 배경 variant |
| `StatGrid` | 아이콘(선택, 순서대로), 라벨, 수치, 설명 |
| `CardGrid` | 아이콘 + 제목 + 설명 카드. `variant` plain/outlined, `icons`(순서대로 Figma 아이콘) |
| `GetInvolvedCards` | 외곽선 링크 카드(제목, `›`, 설명, 사진) |
| `ValueCard` | 아이콘, 제목, 설명 |
| `MentorCard` | Avatar(이니셜), 이름, 직함, 직장, 지역, cohort 출신·직함, "View Profile" |
| `MentorGrid` | 4/2/1열 그리드 |
| `MentorCarousel` | Featured 멘토 가로 캐러셀 |
| `MentorProfileDialog` | 멘토 상세 모달 |
| `EventCard` | 이미지(3:2), 카테고리 배지, 날짜, 제목, 장소/온라인, 상세 링크 |
| `NewsCard` | 이미지(3:2), 카테고리 배지, 날짜, 제목, 요약 |
| `TestimonialCard` | 인용문, 이름, 역할(멘티/멘토, cohort) |
| `TestimonialScroller` | 가로 스크롤(scroll-snap), 키보드 스크롤 가능 영역(`tabindex=0`, `aria-label`). 홈은 `controls="sides"` |
| `FAQSection` | 제목 열(368px) + Accordion |
| `Timeline` | 연도별 항목, 현재/예정 상태 표시 |
| `Gallery` | 정사각 그리드 + Lightbox(Dialog) |
| `TeamGrid` | 사진 카드(이름·직함을 그라디언트 위에), 사진이 없으면 이니셜 |

### `components/pages/<page>/`
페이지 전용 조합 섹션(예: `home/ImpactSection`, `donate/DonationOptions`, `events-news/EventsExplorer`). 재사용 가능성이 생기면 `sections/`로 승격한다.

## 5. 폼 공통 규칙

- 모든 데모 폼은 `"use client"` + zod 스키마(`lib/validation/*`) + `FormField`.
- 검증 시점: 제출 시 전체 검증 → 이후 에러가 있는 필드는 blur·change 시 재검증.
- 제출 실패 시 첫 에러 필드로 focus 이동, 상단에 `FormStatus variant="error"` 요약(`role="alert"`).
- 제출 성공 시 `FormStatus variant="demo"`: "Demo — nothing was sent." 폼 값은 유지하지 않고 초기화.
- 외부 네트워크 요청 없음. 제출 처리 함수(`onSubmit`)는 폼 UI와 분리된 단일 함수로 두어 Phase 3에서 Server Action으로 교체한다.
- 필수 필드는 `required` + 시각적 표시(*) + 스크린리더용 텍스트.

## 6. 접근성 공통 계약

- 페이지당 `h1` 1개, heading 레벨 건너뛰기 금지.
- 랜드마크: `header`, `nav`(aria-label 구분), `main#main`, `footer`.
- 모든 이미지에 의미 있는 `alt`(장식 이미지는 `alt=""`). alt 텍스트도 현지화한다.
- 아이콘 전용 버튼은 `aria-label` 필수.
- 상태 변화(검색 결과 수, 폼 결과)는 `aria-live`로 알린다.
- 모든 인터랙션은 마우스·키보드·터치에서 동일하게 동작한다.
