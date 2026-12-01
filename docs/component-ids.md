# 컴포넌트 ID (디자인 리뷰용)

화면의 각 컴포넌트에 ID를 붙여, 디자인 피드백을 "HOM-03-02 간격 줄이기"처럼 주고받기 위한 체계입니다.

## 보는 법

- 아무 페이지 URL 뒤에 `?ids=1`을 붙이면 색 박스와 ID 라벨이 켜집니다. `?ids=0`이면 꺼집니다.
- 단축키 **Shift+Alt+I**로 켜고 끕니다. 설정은 브라우저에 저장되어 다른 페이지로 이동해도 유지됩니다.
- 라벨을 클릭하면 ID가 클립보드에 복사됩니다. 라벨에 마우스를 올리면 컴포넌트 이름이 보입니다.
- 좌측 하단 배지(`Component IDs · N visible`)를 클릭해도 꺼집니다.
- 배포된 프리뷰에서도 동작합니다. 기본값은 꺼짐이라 일반 방문자에게는 보이지 않습니다.

| 색 | 단계 | 형식 | 예 |
|---|---|---|---|
| 빨강 실선 | 섹션 | `화면-NN` | `HOM-03` |
| 파랑 실선 | 섹션 안 컴포넌트 | `화면-NN-MM` | `HOM-03-05` |
| 초록 점선 | 반복 항목(카드, 행 등). 같은 종류는 같은 ID를 씁니다 | `…a`, `…b` | `HOM-03-05a` |

조건부 요소(빈 상태, 선택 시에만 보이는 항목 등)는 그 요소가 화면에 있을 때만 박스가 그려집니다. 번호는 고정이라, 어떤 요소가 빠져도 뒤 번호가 당겨지지 않습니다.

## 화면 코드

| 코드 | 화면 | 경로 |
|---|---|---|
| GLB | 공통 (헤더, 모바일 메뉴, 푸터, 플로팅 버튼) | 모든 화면 |
| HOM | 홈 | `/` |
| ABT | About ELCA | `/about` |
| RPT | Reports | `/about/reports` |
| MSP | Mentorship | `/get-involved/mentorship` |
| MTR | Mentors | `/get-involved/mentors` |
| DON | Donate | `/get-involved/donate` |
| EVT | Events & News | `/events-news` |
| EVD | 이벤트·워크숍 상세 | `/events-news/[slug]` |
| NWS | 스토리·뉴스 상세 | `/events-news/[slug]` |
| CON | Contact Us | `/contact` |
| ERR | 404 | 없는 경로 |

## 코드에서 찾기

ID는 소스에 문자열로 들어 있습니다. `grep -rn "HOM-03" app components`로 위치를 찾을 수 있습니다. 하위 ID 중에는 컴포넌트가 상위 ID에서 자동으로 만드는 것도 있습니다(Hero, FAQSection, CTASection, MediaFeature, 목록 컴포넌트). 이런 ID는 상위 ID로 검색하세요. 규칙과 헬퍼는 `lib/utils/cid.ts`에, 오버레이는 `components/layout/ComponentIdOverlay.tsx`에 있습니다.

새 컴포넌트를 추가할 때:
- 공용 컴포넌트는 `cid?: string` prop을 받아 루트 요소에 `{...cidAttrs(cid, 'Name')}`를 붙입니다.
- 페이지에서는 다음 번호를 이어서 부여합니다.
- 기존 ID는 재사용하거나 바꾸지 않습니다. 디자인 노트가 그 ID를 참조하고 있기 때문입니다.
- `tests/e2e/component-ids.spec.ts`가 형식, 중복, 화면 코드를 검사합니다.

---

## GLB — 공통

| ID | 컴포넌트 | 설명 |
|---|---|---|
| GLB-01 | Header | 상단 헤더 |
| GLB-01-01 | Logo | 로고 |
| GLB-01-02 | DesktopNav | 데스크톱 내비게이션 (드롭다운 포함) |
| GLB-01-03 | LanguageSwitcher | 언어 전환 EN / KO |
| GLB-01-04 | Button | 헤더 Donate 버튼 |
| GLB-01-05 | MobileNavButton | 모바일 메뉴 열기 버튼 |
| GLB-02 | Dialog | 모바일 메뉴 드로어 |
| GLB-02-01 | MobileNavLinks | 드로어 메뉴 링크 |
| GLB-02-02 | MobileNavActions | 드로어 하단 언어 전환 + Donate |
| GLB-03 | CtaPanel | 페이지 마지막의 사이트 공용 그린 CTA 패널 (`#prefooter`). 각 페이지가 렌더하고, About처럼 자체 CTA가 있으면 대신 그것을 쓴다 |
| GLB-03-01 | CTAText | CTA 제목·본문 |
| GLB-03-02 | CTAButtons | CTA 버튼 그룹 |
| GLB-03-03 | CTAIllustration | CTA 일러스트 (데스크톱만) |
| GLB-04 | Container | 푸터 본문 |
| GLB-04-01 | FooterBrand | 로고·단체명·소개·뉴스레터 |
| GLB-04-02 | FooterLinks | Explore 링크 열 |
| GLB-04-03 | FooterLinks | Get Involved 링크 열 |
| GLB-04-04 | FooterContact | 연락처·SNS 열 |
| GLB-04-05 | NewsletterForm | 뉴스레터 구독 폼 |
| GLB-05 | FooterBottomBar | 저작권·개인정보 바 |
| GLB-06 | FloatingActions | 우측 하단 플로팅 버튼 (맨 위로, 문의) |

## HOM — 홈 `/`

Figma `Home · Desktop · 1440` (`26:30`) 기준. HOM-02, HOM-06, HOM-07, HOM-11과 일부 하위 ID는 새 디자인에서 섹션이 빠져 비어 있다(D36). 비운 ID는 재사용하지 않는다.

| ID | 컴포넌트 | 설명 |
|---|---|---|
| HOM-01 | HeroCarousel | 히어로 캐러셀 (헤더 아래까지 확장) |
| HOM-01-01 | Slides | 슬라이드 영역 |
| HOM-01-01a | Slide | 개별 슬라이드 (활성 슬라이드만 보임) |
| HOM-01-02 | SlideEyebrow | 슬라이드 아이브로우 (그린) |
| HOM-01-04 | SlideTitle | 슬라이드 제목 |
| HOM-01-05 | SlideBody | 슬라이드 본문 |
| HOM-01-06 | SlideCTAs | 슬라이드 CTA 버튼 그룹 |
| HOM-01-10 | SlideIndicators | 슬라이드 점 버튼 그룹 |
| HOM-01-10a | SlideIndicator | 점 버튼 |
| HOM-03 | Section | 목적 (Find Support for Your Next Step) |
| HOM-03-01 | MediaFeature | 이미지 + 제목·본문 블록 |
| HOM-03-01-01 | ImageFrame | 16:9 이미지 |
| HOM-03-01-02 | MediaFeatureText | 제목·본문 |
| HOM-04 | Section | 임팩트 (통계) |
| HOM-04-01 | SectionHeading | 섹션 제목 (가운데 정렬) |
| HOM-04-02 | StatGrid | 통계 그리드 |
| HOM-04-02a | Stat | 통계 항목 (아이콘, 라벨, 숫자) |
| HOM-05 | Section | 멘토십 프로그램 |
| HOM-05-01 | SectionHeading | 섹션 제목·intro |
| HOM-05-02 | Button | Explore Mentorship 버튼 (제목 우측) |
| HOM-05-04 | CardGrid | 프로그램 카드 그리드 |
| HOM-05-04a | Card | 프로그램 카드 |
| HOM-08 | Section | 후기 (Hear from our Mentees) |
| HOM-08-01 | SectionHeading | 섹션 제목 |
| HOM-08-02 | Scroller | 후기 가로 스크롤러 (스크롤바 숨김, 좌우 이동 버튼) |
| HOM-08-02a | TestimonialCard | 후기 카드 |
| HOM-09 | Section | 참여하기 |
| HOM-09-01 | SectionHeading | 섹션 제목 (가운데 정렬) |
| HOM-09-02 | GetInvolvedCards | 참여 방법 카드 그리드 |
| HOM-09-02a | GetInvolvedCard | 참여 방법 카드 (카드 전체가 링크) |
| HOM-10 | FAQSection | FAQ |
| HOM-10-01 | SectionHeading | FAQ 제목 |
| HOM-10-02 | Accordion | FAQ 아코디언 |
| HOM-10-02a | AccordionItem | FAQ 항목 |
| HOM-11-06 | FlagBadges | 플래그 배지 |

## ABT — About ELCA `/about`

Figma `About ELCA · Desktop · 1440` (`41:2809`) 기준. ABT-03, ABT-05, ABT-07, ABT-08은 새 디자인에서 섹션이 빠져 비어 있다(D37).

| ID | 컴포넌트 | 설명 |
|---|---|---|
| ABT-01 | SplitHero | 다크 히어로 (헤더 아래까지 확장) |
| ABT-01-01 | HeroCopy | 아이브로우·제목(h1)·본문·Get Involved 버튼 |
| ABT-01-02 | HeroPhotos | 사진 2장 (가로형, 세로형) |
| ABT-02 | Section | 목적 + 비전·미션 |
| ABT-02-01 | SplitIntro | 제목(Why We Exist) + 소개 단락 |
| ABT-02-02 | CardGrid | 비전·미션 카드 그리드 (외곽선) |
| ABT-02-02a | Card | 비전 카드 / 미션 카드 |
| ABT-04 | Section | 연혁 (Our Story) |
| ABT-04-01 | SectionHeading | 섹션 제목 |
| ABT-04-02 | HistoryTimeline | 연혁 표 |
| ABT-04-02a | HistoryEntry | 연혁 행 |
| ABT-06 | Section | 리더십 & 팀 |
| ABT-06-01 | SectionHeading | 섹션 제목 |
| ABT-06-02 | TeamGrid | 팀원 그리드 |
| ABT-06-02a | TeamCard | 팀원 사진 카드 (사진 없으면 이니셜) |
| ABT-09 | CtaPanel | 재무 보고서 그린 CTA 패널 (사이트 공용 CTA 대신) |
| ABT-09-01 | CTAText | CTA 제목·본문 |
| ABT-09-02 | CTAButtons | CTA 버튼 그룹 |

## RPT — Reports `/about/reports`

| ID | 컴포넌트 | 설명 |
|---|---|---|
| RPT-01 | SplitHero | 다크 히어로 (사진 없음) |
| RPT-01-01 | HeroCopy | 아이브로우·제목(h1)·본문 |
| RPT-02 | Section | 보고서 목록 |
| RPT-02-01 | Tabs | 재무/연간 보고서 탭 (탭 + 패널 전체) |
| RPT-02-02 | ReportList / EmptyState | 보고서 목록, 결과가 없으면 빈 상태 |
| RPT-02-02a | ReportRow | 보고서 행 (연도·제목·요약·View PDF 버튼) |
| GLB-03 | CtaPanel | 페이지 CTA 패널 (문구는 페이지별) |

## MSP — Mentorship `/get-involved/mentorship`

Figma `Mentorship · Source · 1440` (`63:482`) 기준. MSP-03, MSP-07, MSP-10은 새 디자인에서 섹션이 빠져 비어 있다(D40).

| ID | 컴포넌트 | 설명 |
|---|---|---|
| MSP-01 | SplitHero | 다크 히어로 + 사진 1장 |
| MSP-01-01 | HeroCopy | 아이브로우·제목(h1)·본문·CTA |
| MSP-01-02 | HeroPhotos | 사진 |
| MSP-02 | Section | What We Offer |
| MSP-02-01 | SectionHeading | 섹션 제목·소개 |
| MSP-02-03 | RuledFeatureGrid | 혜택 4개 (구분선 + 아이콘) |
| MSP-02-03a | RuledFeature | 혜택 하나 |
| MSP-04 | Section | Who Can Apply |
| MSP-04-01 | SectionHeading | 섹션 제목 (왼쪽 열) |
| MSP-04-02 | CheckList | 지원 자격 목록 |
| MSP-04-02a | CheckItem | 자격 항목 |
| MSP-05 | Section | Application Phase |
| MSP-05-01 | SectionHeading | 섹션 제목 (왼쪽 열) |
| MSP-05-02 | StepList | 세로 타임라인 |
| MSP-05-02a | Step | 단계 하나 |
| MSP-06 | Section | Program Details |
| MSP-06-01 | SectionHeading | 섹션 제목 |
| MSP-06-02 | FactList | 기간·방식·빈도·비용 |
| MSP-06-02a | Fact | 항목 하나 |
| MSP-08 | Section | Success Stories |
| MSP-08-01 | SectionHeading | 섹션 제목 |
| MSP-08-02 | StoryList | 후기 목록 |
| MSP-08-02a | TestimonialCard | 후기 카드 |
| MSP-09 | Section | Apply (#apply) |
| MSP-09-01 | SectionHeading | 섹션 제목·소개 |
| MSP-09-02 | FactList | 다음 기수·지원 마감 |
| MSP-09-04 | Button | Apply Now (다이얼로그 열기) |
| MSP-11 | Dialog | 멘티 지원 다이얼로그 |
| GLB-03 | CtaPanel | 페이지 CTA 패널 (문구는 페이지별) |

## MTR — Mentors `/get-involved/mentors`

Figma `Mentors · Source · 1440` (`64:1502`) 기준. MTR-02는 새 디자인에서 섹션이 빠져 비어 있다(D40). 공용 CtaPanel(GLB-03)이 없다.

| ID | 컴포넌트 | 설명 |
|---|---|---|
| MTR-01 | SplitHero | 다크 히어로 + 정사각 사진 |
| MTR-01-01 | HeroCopy | 아이브로우·제목(h1)·본문·CTA |
| MTR-01-02 | HeroPhotos | 사진 |
| MTR-03 | Section | All Mentors (#directory) |
| MTR-03-01 | SectionHeading | 섹션 제목·소개 (왼쪽) |
| MTR-03-02 | MentorSearch | 이름 검색 (제목 오른쪽) |
| MTR-03-03 | ResultCount | "Showing N of M mentors" |
| MTR-03-04 | MentorGrid | 멘토 카드 2열 |
| MTR-03-04a | MentorCard | 멘토 카드 |
| MTR-03-05 | EmptyState | 검색 결과 없음 |
| MTR-03-06 | Button | Load more |
| MTR-04 | CTASection | Become a Mentor (#become-a-mentor) |
| MTR-04-01 | CTAText | 제목·본문 |
| MTR-04-02 | CTAButtons | 버튼 |
| MTR-05 | Dialog | 멘토 프로필 다이얼로그 |

## DON — Donate `/get-involved/donate`

Figma `Donate · Source · 1440` (`65:3131`) 기준. DON-03, DON-04, DON-06은 새 디자인에서 섹션이 빠져 비어 있다(D40).

| ID | 컴포넌트 | 설명 |
|---|---|---|
| DON-01 | SplitHero | 다크 히어로 + 사진 1장 |
| DON-01-01 | HeroCopy | 아이브로우·제목(h1)·본문·CTA |
| DON-01-02 | HeroPhotos | 사진 |
| DON-02 | Section | Why Donate |
| DON-02-01 | SectionHeading | 섹션 제목·소개 |
| DON-02-03 | CardGrid | 후원 사용처 카드 3개 (tile) |
| DON-02-03a | Card | 카드 하나 |
| DON-05 | Section | Donation Options (#donation-options) |
| DON-05-01 | SectionHeading | 섹션 제목·소개 |
| DON-05-02 | DonationSelector | 빈도·금액·후원자 정보 + 요약 박스 |
| GLB-03 | CtaPanel | 페이지 CTA 패널 (문구는 페이지별) |

## EVT — Events & News `/events-news`

Figma `Events & News · Source · 1440` (`67:4130`) 기준. EVT-01, EVT-03, EVT-05, EVT-06, EVT-09는 새 디자인에서 빠져 비어 있다(D40). EVT-07은 사진 갤러리 리캡 대신 지난 행사 가로 스크롤이 쓴다.

| ID | 컴포넌트 | 설명 |
|---|---|---|
| EVT-02 | FeaturedHero | 다크 영역 + 대표 이벤트. 페이지 h1(화면에 숨김) |
| EVT-02-02 | EventPhotoCard | 대표 이벤트 사진 카드 (1184×400) |
| EVT-04 | Section | Upcoming Events & Workshops (#events) |
| EVT-04-01 | SectionHeading | 섹션 제목 |
| EVT-04-02 | CardList | 예정 이벤트 목록 |
| EVT-04-02a | EventPhotoCard | 이벤트 사진 카드 (379×500) |
| EVT-07 | Section | Past Events |
| EVT-07-01 | SectionHeading | 섹션 제목 |
| EVT-07-02 | Scroller | 지난 이벤트 가로 스크롤 (좌우 버튼) |
| EVT-07-02a | EventPhotoCard | 이벤트 사진 카드 |
| EVT-08 | Section | Host or Request an Event |
| EVT-08-01 | SectionHeading | 섹션 제목 |
| EVT-08-02 | Tabs | Host / Request 탭 |
| EVT-08-03 | HostEventForm / RequestEventForm | 선택된 탭의 폼 |
| GLB-03 | CtaPanel | 페이지 CTA 패널 (문구는 페이지별) |

## EVD — 이벤트·워크숍 상세 `/events-news/[slug]`

| ID | 컴포넌트 | 설명 |
|---|---|---|
| EVD-01 | DetailHeader | 상세 헤더 |
| EVD-01-01 | Breadcrumb | 브레드크럼 |
| EVD-01-02 | BadgeRow | 카테고리·상태·플래그 배지 |
| EVD-01-03 | Title | 이벤트 제목 (h1) |
| EVD-01-04 | Summary | 요약문 |
| EVD-01-05 | DetailList | 일시·장소·대상·정원 목록 |
| EVD-01-05a | DetailItem | 정보 항목 |
| EVD-01-06 | Button | Register 바로가기 (예정 이벤트만) |
| EVD-02 | Section | 본문 |
| EVD-02-01 | ImageFrame | 대표 이미지 |
| EVD-02-02 | RichText | 본문 |
| EVD-02-03 | Agenda | 아젠다 (있을 때만) |
| EVD-02-03a | AgendaItem | 아젠다 항목 |
| EVD-02-04 | RegisterPanel | 등록 패널 (#register, 예정 이벤트만) |
| EVD-02-05 | EventRegisterForm | 등록 폼 (예정 이벤트만) |
| EVD-03 | Section | 사진 리캡 (지난 이벤트 + 사진이 있을 때) |
| EVD-03-01 | SectionHeading | 섹션 제목 |
| EVD-03-02 | Gallery | 사진 갤러리 |
| EVD-03-02a | GalleryPhoto | 갤러리 사진 |
| EVD-03-02b | Button | 갤러리 Load more 버튼 |
| EVD-03-02c | Dialog | 사진 라이트박스 |
| EVD-04 | RelatedContent | 관련 콘텐츠 |
| EVD-04-01 | SectionHeading | 섹션 제목 |
| EVD-04-02 | RelatedList | 관련 카드 목록 |
| EVD-04-02a | EventCard / NewsCard | 관련 콘텐츠 카드 |

## NWS — 스토리·뉴스 상세 `/events-news/[slug]`

| ID | 컴포넌트 | 설명 |
|---|---|---|
| NWS-01 | DetailHeader | 상세 헤더 |
| NWS-01-01 | Breadcrumb | 브레드크럼 |
| NWS-01-02 | BadgeRow | 카테고리·플래그 배지 |
| NWS-01-03 | Title | 글 제목 (h1) |
| NWS-01-04 | PostMeta | 게시일·작성자 |
| NWS-02 | Section | 본문 |
| NWS-02-01 | ImageFrame | 대표 이미지 |
| NWS-02-02 | RichText | 본문 |
| NWS-03 | RelatedContent | 관련 콘텐츠 |
| NWS-03-01 | SectionHeading | 섹션 제목 |
| NWS-03-02 | RelatedList | 관련 카드 목록 |
| NWS-03-02a | EventCard / NewsCard | 관련 콘텐츠 카드 |

## CON — Contact Us `/contact`

Figma `Contact · Source · 1440` (`68:5828`) 기준. 폼(CON-03)이 연락처(CON-02)보다 먼저 온다. CON-04, CON-05는 새 디자인에서 섹션이 빠져 비어 있다(D40).

| ID | 컴포넌트 | 설명 |
|---|---|---|
| CON-01 | SplitHero | 다크 히어로 + 사진 1장 |
| CON-01-01 | HeroCopy | 아이브로우·제목(h1)·본문 |
| CON-01-02 | HeroPhotos | 사진 |
| CON-03 | Section | Send Us a Message (#contact-form) |
| CON-03-01 | SectionHeading | 섹션 제목·소개 (왼쪽 열) |
| CON-03-02 | ContactForm | 문의 폼 |
| CON-02 | Section | Ways to Reach Us (#contact-info) |
| CON-02-01 | SectionHeading | 섹션 제목 |
| CON-02-02 | InfoCards | Email·Location |
| CON-02-02a | EmailCard | 이메일 |
| CON-02-02b | LocationCard | 위치 |
| CON-02-02c | SocialCard | 소셜 미디어 링크 |
| CON-02-03 | ImageFrame | 커뮤니티 사진 |
| GLB-03 | CtaPanel | 페이지 CTA 패널 (문구는 페이지별) |

## ERR — 404

| ID | 컴포넌트 | 설명 |
|---|---|---|
| ERR-01 | Section | 404 섹션 |
| ERR-01-01 | NotFoundTitle | 404 제목 (h1) |
| ERR-01-02 | NotFoundBody | 안내 문단 |
| ERR-01-03 | Button | 홈으로 버튼 |
