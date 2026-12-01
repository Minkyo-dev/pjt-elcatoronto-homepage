<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## ELCA 디자인 기준

UI를 만들거나 고치기 전에 [`docs/specs/09-design-conventions.md`](docs/specs/09-design-conventions.md)를 읽는다. 브랜드 배경과 미확정 항목은 [`docs/specs/08-branding.md`](docs/specs/08-branding.md)에 있다.

- 기준은 Figma *ELCA – Website Design System 2026*의 페이지 시안이다(홈: `26:30`). 시안과 똑같이 구현하되, 인스턴스가 시스템 밖 값(추가 서체, 접근성 미달, 이전 네이비 팔레트)을 쓰면 마스터 컴포넌트 값을 쓴다.
- 토큰: `brand` `#CCFA78`, `ink` `#282828`, `ink-strong` `#171717`, `ink-muted` `#525252`, `surface` 흰색. 서체는 DM Sans 하나(한글 Noto Sans KR). 그린 위 글자는 항상 ink 계열이다.
- 시각 값은 `app/globals.css`와 `components/ui/*`에만 둔다. 다른 곳에서는 토큰 유틸리티만 쓴다(hex, px 임의값 금지, 단위 테스트로 검사).
- 버튼, 카드, 섹션, 제목, Header, Footer는 공용 컴포넌트를 쓴다. 같은 마크업을 복사하지 말고 prop을 추가한다.
- 페이지 마지막 그린 CTA 패널은 Footer가 아니라 각 페이지가 `CtaPanel`로 렌더한다. 시안마다 문구·버튼이 다르니 페이지 시안의 GLB-03을 확인한다(Home만 `siteSettings.preFooterCta`, 나머지는 `data/mock/pages/*`의 `cta`). 시안에 패널이 없으면 넣지 않는다(Mentors).
- 섹션 여백과 제목 아래 간격은 Figma px 값을 그대로 prop으로 준다(`Section space={48} spaceBottom={96}`, `SectionHeading spacing={32}`).
- `cn()`은 클래스 충돌을 병합하지 않는다. 기본값과 같은 속성을 `className`으로 덮어쓰지 말고 prop(`space`, `spacing`, `size`, `variant`)으로 바꾼다.
- Sanity 스키마, 쿼리, Repository는 디자인 작업에서 바꾸지 않는다(사용자가 요청하면 바꾸고 00 문서에 결정으로 남긴다, 예: D39). 시안 문구는 `data/mock/pages/*`에 EN/KO로 반영한다. 컬렉션 샘플을 바꿨으면 `scripts/seed-sanity.ts`로 Sanity에도 반영하고, 없어진 시드 ID는 `RETIRED`에 적는다.
- Figma 아이콘·이미지는 내려받아 `public/icons`(`AssetIcon`에 등록)와 `public/images/<page>`에 둔다. 다시 그리거나 비슷한 아이콘으로 바꾸지 않는다.
- 레거시 토큰(`primary`, `secondary`, `accent`, `text`, `muted`, `border` 등)은 전환 전 페이지용 별칭이다. 새 코드에서는 쓰지 않는다.
- 페이지를 전환하면 09 문서 §9 체크리스트를 따르고 §8 현황을 갱신한다.
