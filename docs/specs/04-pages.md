# 04. 페이지별 설계 (Pages)

## 표기
- **병합 원칙:** 원본의 기본 섹션 순서와 "페이지별 추가 지시"가 충돌하면 추가 지시를 우선하고 두 목록을 병합한다 (Decision D3).
- 모든 경로 앞에는 `/{locale}`이 붙는다(`/en`, `/ko`). 아래에서는 생략한다.
- `[S]` = `isSample` (SAMPLE 배지), `[R]` = `needsReview` (검수 배지).
- 모든 FAQ·Q&A는 Accordion이다.
- 섹션의 문구(제목·설명·CTA 라벨)는 해당 페이지 singleton(`homePage` 등) mock에서 오고, 목록은 컬렉션 mock에서 온다 ([05-data-model.md](05-data-model.md)).

## 라우트 요약

| # | 경로 | 페이지 | Hero | Primary CTA |
|---|---|---|---|---|
| 1 | `/` | Home | HeroCarousel (사진) | Explore Mentorship → `/get-involved/mentorship` |
| 2 | `/about` | About ELCA | dark + 사진 2장 | Get Involved → `/get-involved/mentorship` |
| 3 | `/about/reports` | Reports | dark (사진 없음) | — |
| 4 | `/get-involved/mentorship` | Mentorship | dark + 사진 | Apply for Mentorship → `#apply` |
| 5 | `/get-involved/mentors` | Mentors | dark + 정사각 사진 | Become a Mentor → `/contact?topic=mentor` |
| 6 | `/get-involved/donate` | Donate | dark + 사진 | Make a Donation → `#donation-options` |
| 7 | `/events-news` | Events & News | 대표 이벤트 사진 카드 | 대표 이벤트 → 상세 |
| 8 | `/events-news/[slug]` | Event / News 상세 | 상세 헤더 | Register (Demo) → `#register` (예정 이벤트만) |
| 9 | `/contact` | Contact Us | dark + 사진 | Send Message (폼 제출) |

---

## 1. Home `/`

**목적:** 브랜드와 멘토십 가치를 빠르게 소개하고 멘티 신청·멘토 지원·후원으로 유도.
**시안:** Figma `Home · Desktop · 1440` (`26:30`). 시각 규칙은 [09](09-design-conventions.md).

| 순서 | ID | 섹션 | 내용 | 데이터 |
|---|---|---|---|---|
| 1 | HOM-01 | **HeroCarousel** | 1440×608, 헤더 아래까지 확장. 사진 + 오버레이 + eyebrow(그린) + 제목 + 본문 + CTA. 3 슬라이드:<br>① Overview — "Explore Mentorship"(흰 버튼) + "Become a Mentee"(어두운 버튼)<br>② For Mentors — "Become a Mentor" → `/get-involved/mentors#become-a-mentor`<br>③ Upcoming Event — 예정 이벤트 제목·요약·커버 이미지 → `/events-news/[slug]` | `homePage.heroSlides`, ③은 Sanity 예정 이벤트 |
| 2 | HOM-03 | **Purpose** | 16:9 이미지(480) + 제목 + 소개 단락 | `homePage.purpose` |
| 3 | HOM-04 | **Impact** | 가운데 제목 + 통계 4개(아이콘, 라벨, 숫자) | Sanity `stat[]` (group: `home`) |
| 4 | HOM-05 | **Mentorship program** | 제목·intro + "Explore Mentorship"(secondary) + 카드 3개(달력 아이콘) | `homePage.mentorshipPreview` |
| 5 | HOM-08 | **Testimonials** | 외곽선 카드 가로 스크롤. 스크롤바 숨김, 좌우 이동 버튼 | Sanity 멘티·멘토 후기 |
| 6 | HOM-09 | **Get Involved** | 가운데 제목 + 링크 카드 3개(제목, `›`, 설명, 사진) | `homePage.getInvolved` |
| 7 | HOM-10 | **FAQ** | 제목 열 + 아코디언 5개 | `faq[]` (group: `home`) |

**Hero 캐러셀 동작:** 자동 재생 없음(D35). 하단 가운데 점 3개(44px 버튼)로 이동, 현재 슬라이드는 `aria-current`.
**제거된 섹션(D36):** 후원사 바(HOM-02), 추천 멘토(HOM-06), Events & News 하이라이트(HOM-07). ID는 재사용하지 않는다.

---

## 2. About ELCA `/about`

**목적:** 조직의 목적, 비전, 역사, 팀 소개.
**시안:** Figma `About ELCA · Desktop · 1440` (`41:2809`). 시각 규칙은 [09](09-design-conventions.md).

| 순서 | ID | 섹션 | 내용 | 데이터 |
|---|---|---|---|---|
| 1 | ABT-01 | **SplitHero** | 다크 배경, 헤더 아래까지 확장. eyebrow(그린) + h1 + 본문 + "Get Involved"(흰 버튼) + 사진 2장 | `aboutPage.hero` (`images` 포함) |
| 2 | ABT-02 | **Why We Exist** | 제목 + 소개 단락(2단), 비전·미션 외곽선 카드 2개(Figma 아이콘 타일) | `aboutPage.purpose`, `aboutPage.missionVision` |
| 3 | ABT-04 | **Our Story** | 연도 열 + 제목·설명, 행 사이 어두운 구분선 | Sanity `timelineEntry[]` |
| 4 | ABT-06 | **Leadership & Team** | 사진 카드 3열(이름·직함·소속을 그라디언트 위에). 사진이 없으면 이니셜 | Sanity `teamMember[]` |
| 5 | ABT-09 | **Financial Reports CTA** | 그린 패널 + "View Reports"·"Donate"(어두운 버튼). 사이트 공용 CTA(GLB-03) 대신 표시 | `aboutPage.cta` |

**제거된 섹션(D37):** 핵심 가치(ABT-02 이전 구성), 미션·비전 단독 섹션(ABT-03), 임팩트 통계(ABT-05), 보고서 티저(ABT-07), Q&A(ABT-08).
**데이터(D39):** `teamMember.affiliation`(소속) 필드를 추가했다. 팀 이름·직함·소속·사진과 연혁 문구는 시안 내용으로 Sanity에 시드했다. 팀 사진은 시안의 자리표시 사진(`isSample`)이므로 실제 사진으로 바꿔야 한다.

## 3. Reports `/about/reports`

| 순서 | 섹션 | 내용 |
|---|---|---|
시안 `Reports · Source · 1440` (`62:183`).

| 순서 | ID | 섹션 | 내용 | 데이터 |
|---|---|---|---|---|
| 1 | RPT-01 | Hero | 다크 Hero(헤더 아래까지, 616px), 사진 없이 문구만(`SplitHero` 사진 생략) | `reportsPage.hero` |
| 2 | RPT-02 | **Reports / Type** | 탭(Financial Statements / Annual Reports) + 외곽선 행(연도·제목·요약·"View PDF" 6px 버튼). 위아래 96px | Sanity `report[]` |
| 3 | GLB-03 | CtaPanel | "Questions About Our Reports?" + Contact Us · Donate | `reportsPage.cta` |

- `report.file`이 있으면 "View PDF"가 파일을 새 탭으로 연다. 없으면 같은 버튼이 비활성(50%)이고, 스크린 리더에는 "(Sample — file not available)"을 덧붙인다.
- 시안의 두 번째 행 버튼 문구("file not available", 이전 네이비색)는 인스턴스 오류로 보고 첫 행과 같게 맞췄다.
- 샘플 배지는 표시하지 않는다(D34). 결과가 없는 탭은 EmptyState.

---

## 4. Mentorship `/get-involved/mentorship`

**목적:** 프로그램 혜택·절차·대상 안내와 신청 유도. 시안 `Mentorship · Source · 1440` (`63:482`).

| 순서 | ID | 섹션 | 내용 | 데이터 |
|---|---|---|---|---|
| 1 | MSP-01 | Hero | 다크 `SplitHero` + 사진 1장(400×360) + "Apply for Mentorship" → `#apply` | `mentorshipPage.hero` |
| 2 | MSP-02 | **What We Offer** | 제목·소개 + `RuledFeatureGrid` 2×2(구분선 끝에 아이콘) | `mentorshipPage.offer` |
| 3 | MSP-04 | **Who Can Apply** | 왼쪽 제목, 오른쪽 `CheckList` | `mentorshipPage.eligibility` |
| 4 | MSP-05 | **Application Phase** | 왼쪽 제목, 오른쪽 `StepList` 세로 타임라인(01–06, 기간 표시) | `mentorshipPage.process` |
| 5 | MSP-06 | **Program Details** | `FactList` 4칸(기간·방식·빈도·비용) | `mentorshipPage.details` |
| 6 | MSP-08 | **Success Stories** | 멘티 후기 3개(`TestimonialCard size="sm"`) | `testimonial[]` (author: `mentee`) |
| 7 | MSP-09 | **Apply** `#apply` | 왼쪽 제목·소개 + "Apply Now" → **MenteeApplyDialog**, 오른쪽 다음 기수·마감일 `FactList` | `mentorshipPage.apply`, Sanity `nextCohort` |
| 8 | GLB-03 | CtaPanel | "Questions Before You Apply?" + Contact Us · Donate | `mentorshipPage.cta` |

**제거된 섹션(D40):** 띠배너(MSP-03), What You'll Achieve(MSP-07), FAQ(MSP-10).

**MenteeApplyDialog (데모 폼):** 이름*, 이메일*, 학교/학년*, 관심 분야(다중 선택)*, 지원 동기(최대 500자). 검증만 수행하고 DEMO 상태 표시.

---

## 5. Mentors `/get-involved/mentors`

**목적:** 멘토 프로필 탐색. 시안 `Mentors · Source · 1440` (`64:1502`).

| 순서 | ID | 섹션 | 내용 | 데이터 |
|---|---|---|---|---|
| 1 | MTR-01 | Hero | 다크 `SplitHero` + 정사각 사진(400×400, 32px) + "Become a Mentor" → `/contact?topic=mentor` | `mentorsPage.hero` |
| 2 | MTR-03 | **All Mentors** `#directory` | 왼쪽 제목·소개, 오른쪽 이름 검색 + "Showing N of M mentors"(`aria-live`) + 카드 2열 + "Load more"(6명 단위) + 결과 없음 EmptyState("검색어 지우기") | `getMentors()` |
| 3 | MTR-05 | Profile Dialog | 카드의 이름을 누르면 열림 | — |
| 4 | MTR-04 | **Become a Mentor** `#become-a-mentor` | `CTASection` 한 줄(오른쪽 버튼) → `/contact?topic=mentor` | `mentorsPage.cta` |

- 시안에 공용 CtaPanel(GLB-03)이 없어 Mentors는 MTR-04로 끝난다(D40).
- **제거된 섹션(D40):** Featured Mentors(MTR-02).
- 시안의 디렉터리 프레임은 이름이 "Heading and search"인데 검색창이 숨겨져 있다. 소개 문구가 검색을 안내하므로 검색창은 제목 오른쪽에 둔다.

### MentorCard 필드 (Decision D5, D40)
이니셜 Avatar(64px), 이름(누르면 Profile Dialog), 회사·직무 회색 칩(`company, jobTitle`), `• 지역`(`location`), `Mentoring:` 전문 분야(`expertise`를 ` · `로 연결). **사진·별점 없음.**
시안 카드의 학교, `Interests:`(관심사), `Mentoring:` 문장은 Sanity `mentor`에 해당 필드가 없어 가장 가까운 필드로 채운다.

### Profile Dialog 필드
카드 필드 전체 + 소개(bio), 출신 cohort, 전문 분야 태그, LinkedIn 링크(있을 때).

### 검색 동작
- 대상: 현재 로케일 이름 + 다른 로케일 이름(한글·영문 이름 모두 검색되도록). 대소문자·앞뒤 공백 무시.
- 입력 즉시 필터링(`useDeferredValue`로 입력 지연 없이 처리). 검색어가 바뀌면 "Load more" 페이지를 초기화.
- industry / role / location 필터는 **UI 없음**. 데이터 필드만 예약.

---

## 6. Donate `/get-involved/donate`

**목적:** 후원 필요성 설명과 후원 유도. 시안 `Donate · Source · 1440` (`65:3131`).

| 순서 | ID | 섹션 | 내용 | 데이터 |
|---|---|---|---|---|
| 1 | DON-01 | Hero | 다크 `SplitHero` + 사진 1장(400×360) + "Make a Donation" → `#donation-options` | `donatePage.hero` |
| 2 | DON-02 | **Why Donate** | 제목·소개 + `CardGrid variant="tile"` 3개(장학금·세미나·커뮤니티 행사) | `donatePage.why` |
| 3 | DON-05 | **Donation Options** `#donation-options` | DonationSelector (아래) | `donationTier[]` |
| 4 | GLB-03 | CtaPanel | "Get to Know ELCA" + About ELCA | `donatePage.cta` |

- **제거된 섹션(D40):** Donation Impact(DON-03), How Funds Are Used(DON-04), FAQ(DON-06). 금액별 효과 문구는 DonationSelector 요약에 계속 나온다.
- 시안의 Why Donate 카드는 세 개 모두 같은 아이콘(인스턴스 오류)이라, 숨은 카드에 있던 책·사람 아이콘을 각 카드에 쓴다.

### DonationSelector (데모)
- 빈도 토글: 일시 후원 / 월 정기 (각진 토글, 선택 시 ink 배경).
- 금액: 프리셋 4개 + "Other" 직접 입력(CAD, 최소 $5, 최대 $10,000, 정수).
- 오른쪽 요약 박스: "You Are Giving CA$50." + 해당 금액의 효과 문구 + "Continue".
- 선택 사항(Your details): 이름, 이메일 — 18px 라벨 + 밑줄 입력.
- "Continue" → 데모 안내 "Demo — no payment was processed." 결제 연동 없음.

---

## 7. Events & News `/events-news`

**목적:** 다가오는 행사와 지난 행사를 보여 주고 행사 제안·요청을 받는다. 시안 `Events & News · Source · 1440` (`67:4130`).

| 순서 | ID | 섹션 | 내용 | 데이터 |
|---|---|---|---|---|
| 1 | EVT-02 | **Featured** (Hero 대신) | 다크 영역(616px, 헤더 아래까지) 안에 1184×400 `EventPhotoCard size="lg"`. 페이지 h1은 화면에 보이지 않는 "Events & News" | `featured` 플래그 항목 |
| 2 | EVT-04 | **Upcoming Events & Workshops** `#events` | `EventPhotoCard` 3열(379×500), 날짜 오름차순 | `getEvents({ status: 'upcoming' })` |
| 3 | EVT-07 | **Past Events** | 같은 카드의 가로 스크롤(`Scroller controls="sides"`), 오래된 순. 시안의 자동 넘김은 쓰지 않는다(D35) | `getEvents({ status: 'past' })` |
| 4 | EVT-08 | **Host or Request an Event** | Tabs: ① Host an Event ② Request an Event — 데모 폼(얇은 밑줄 입력) | `eventsPage.forms` |
| 5 | GLB-03 | CtaPanel | "Get to Know ELCA’s Mentorship Program" + Explore Mentorship · Donate(둘 다 외곽선) | `eventsPage.cta` |

- 사진 카드 캡션: 제목, 방식(In person/Online/Hybrid)·장소, 오른쪽에 날짜·시간·시간대(EST/EDT, 토론토 기준).
- **제거된 섹션(D40):** 텍스트 Hero(EVT-01), 카테고리 탭(EVT-03), 타임라인(EVT-05), News & Stories(EVT-06), 사진 갤러리 Recap(이전 EVT-07), Event Q&A(EVT-09). 시안에서 숨김 처리된 블록이다. 스토리·뉴스 상세 페이지(`/events-news/[slug]`)는 그대로 있지만 목록 진입점은 없다.

### 데모 폼
- **Host an Event (멘토):** 이름*, 이메일*, 멘토 cohort(선택), 이벤트 유형(Workshop/Seminar/Networking/Other)*, 제안 주제*, 희망 시기*, 형식(온/오프라인/하이브리드)*, 설명*(최대 1000자).
- **Request an Event (Q&A):** 이름*, 이메일*, 요청 주제*, 질문·요청 내용*(최대 1000자).
- 버튼은 "Submit". 제출 후 안내 문구가 데모임을 알린다.

---

## 8. Event / News 상세 `/events-news/[slug]`

### Event·Workshop
| 순서 | 섹션 | 내용 |
|---|---|---|
| 1 | Breadcrumb | Events & News › 제목 |
| 2 | 상세 헤더 | 카테고리 배지, 제목(`h1`), 일시(Toronto 시간), 장소/온라인, 대상, 정원 `[S]` |
| 3 | 대표 이미지 | 16:9 |
| 4 | 본문 | Portable Text 소개 + 아젠다 목록 |
| 5 | **Register** `#register` (예정 이벤트만) | 데모 등록 폼: 이름*, 이메일*, 멘티 cohort(선택), 질문(선택) |
| 5' | **Recap** (지난 이벤트) | 등록 폼 대신 Gallery + 요약 |
| 6 | Related | 같은 카테고리 3건 |

### Story·News
Breadcrumb → 카테고리 배지, 제목(`h1`), 날짜, 작성자 → 대표 이미지 → Portable Text 본문 → Related 3건.

- 알 수 없는 slug → `notFound()` (`[locale]/not-found.tsx`).
- 이벤트 상세 metadata에 이벤트 제목·요약·대표 이미지(OG)를 넣는다.

---

## 9. Contact Us `/contact`

시안 `Contact · Source · 1440` (`68:5828`).

| 순서 | ID | 섹션 | 내용 | 데이터 |
|---|---|---|---|---|
| 1 | CON-01 | Hero | 다크 `SplitHero` + 사진 1장(400×336) | `contactPage.hero` |
| 2 | CON-03 | **Send Us a Message** `#contact-form` | 왼쪽 제목·소개, 오른쪽 폼: Your Name*, Your Email*, Phone Number(선택), Reason for Inquiry*(General / Mentorship / Become a Mentor / Donation / Event / Partnership), Message*(최대 2000자, 아래 글자 수) + "Send Message" | — |
| 3 | CON-02 | **Ways to Reach Us** `#contact-info` | 왼쪽 제목 + 아래 Social Media 링크, 오른쪽 Email·Location + 사진(752×300) | `siteSettings`, `contactPage.info.image` |
| 4 | GLB-03 | CtaPanel | "Curious About Mentorship?" + Explore Mentorship · Donate(어두운 버튼) | `contactPage.cta` |

- 시안 순서대로 폼이 연락처보다 먼저 온다.
- **제거된 섹션(D40):** Location 지도 placeholder(CON-04), FAQ(CON-05).
- `?topic=` 값(`general`, `mentorship`, `mentor`, `donation`, `event`, `partnership`)으로 문의 유형을 미리 선택. 알 수 없는 값은 무시. hydration 후 `useSyncExternalStore`로 읽어 정적 렌더링 유지 (D24).

---

## 부록 A. CTA·링크 매핑 (E2E 검증 대상)

| 출발 | CTA | 대상 |
|---|---|---|
| Header | Donate | `/get-involved/donate` |
| Home Hero ① | Become a Mentee / Explore Mentorship | `/get-involved/mentorship` |
| Home Hero ② | Become a Mentor | `/get-involved/mentors#become-a-mentor` |
| Home Hero ③ | View Event Details | `/events-news/[slug]` |
| Home Mentorship | Explore Mentorship | `/get-involved/mentorship` |
| Home Get Involved | Become a Mentee / Become a Mentor / Donate (카드 전체 링크) | `/get-involved/mentorship` / `/get-involved/mentors#become-a-mentor` / `/get-involved/donate` |
| About | Get Involved | `/get-involved/mentorship` |
| About | View Reports | `/about/reports` |
| Mentorship | Apply for Mentorship | `#apply` |
| Mentors | Become a Mentor | `/contact?topic=mentor` |
| Donate | Make a Donation | `#donation-options` |
| Events & News | 이벤트 사진 카드(제목 링크가 카드 전체) | `/events-news/[slug]` |
| CtaPanel (GLB-03) | Explore Mentorship / Donate | `/get-involved/mentorship` / `/get-involved/donate` |
| Floating | Contact | `/contact` |
