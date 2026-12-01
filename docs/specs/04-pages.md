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
| 2 | `/about` | About ELCA | typography | Get Involved → `/get-involved/mentorship` |
| 3 | `/about/reports` | Reports | typography | — |
| 4 | `/get-involved/mentorship` | Mentorship | photo | Apply for Mentorship → `#apply` |
| 5 | `/get-involved/mentors` | Mentors | typography | Become a Mentor → `/contact?topic=mentor` |
| 6 | `/get-involved/donate` | Donate | photo | Make a Donation → `#donation-options` |
| 7 | `/events-news` | Events & News | typography | View Upcoming Events → `#events` |
| 8 | `/events-news/[slug]` | Event / News 상세 | 상세 헤더 | Register (Demo) → `#register` (예정 이벤트만) |
| 9 | `/contact` | Contact Us | typography | Send Message (Demo) → `#contact-form` |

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
| 3 | GLB-03 | CtaPanel | 사이트 공용 CTA | `siteSettings.preFooterCta` |

- `report.file`이 있으면 "View PDF"가 파일을 새 탭으로 연다. 없으면 같은 버튼이 비활성(50%)이고, 스크린 리더에는 "(Sample — file not available)"을 덧붙인다.
- 시안의 두 번째 행 버튼 문구("file not available", 이전 네이비색)는 인스턴스 오류로 보고 첫 행과 같게 맞췄다.
- 샘플 배지는 표시하지 않는다(D34). 결과가 없는 탭은 EmptyState.

---

## 4. Mentorship `/get-involved/mentorship`

**목적:** 프로그램 혜택·절차·대상 안내와 신청 유도.

| 순서 | 섹션 | 내용 | 데이터 |
|---|---|---|---|
| 1 | **Program Hero** (photo) | 멘토십 소개 + "Apply for Mentorship" → `#apply` | `mentorshipPage.hero` |
| 2 | **What We Offer** | 요약·개요 + 혜택(Benefit) 카드 | `mentorshipPage.offer` |
| 3 | **Become a Mentee 띠배너** | 한 줄 메시지 + "Apply" → `#apply` | `mentorshipPage.inlineCta` |
| 4 | **Who Can Apply** | 자격 조건 목록 | `mentorshipPage.eligibility` |
| 5 | **Application Phase** | 단계: 모집(1월·7월 `[R]`) → 지원서 제출 → 매칭 → Kickoff → 활동 → 수료. 각 단계 기간 `[S]` | `mentorshipPage.process` |
| 6 | **Program Details** | 기간·방식·형식(온/오프라인, 빈도) `[S]` | `mentorshipPage.details` |
| 7 | **What You'll Achieve** | 성과 항목 카드 | `mentorshipPage.outcomes` |
| 8 | **Success Stories** | TestimonialCard (멘티 후기) | `testimonial[]` (author: `mentee`) |
| 9 | **Apply** `#apply` | 다음 cohort 안내(모집 기간·시작일 `[S]`) + "Apply Now (Demo)" → **MenteeApplyDialog** | `mentorshipPage.apply` |
| 10 | **FAQ** | Accordion | `faq[]` (group: `mentorship`) |

**MenteeApplyDialog (데모 폼):** 이름*, 이메일*, 학교/학년*, 관심 분야(다중 선택)*, 지원 동기(최대 500자). 검증만 수행하고 DEMO 상태 표시.

---

## 5. Mentors `/get-involved/mentors`

**목적:** 멘토 프로필 탐색.

| 순서 | 섹션 | 내용 | 데이터 |
|---|---|---|---|
| 1 | **Intro** (typography Hero) | 제목 + 디렉터리 소개 + "Become a Mentor" → `/contact?topic=mentor` | `mentorsPage.hero` |
| 2 | **Featured Mentors** | 4명 (MentorGrid) | `getFeaturedMentors(4)` |
| 3 | **Directory** | 이름 검색 입력 + 결과 수(`aria-live`) + MentorGrid(4/2/1열) + "Load more"(12명 단위) + 결과 없음 EmptyState("검색어 지우기" 액션) | `getMentors()` |
| 4 | **Profile Dialog** | 카드의 "View Profile"로 열림 | — |
| 5 | **Become a Mentor** `#become-a-mentor` | CTASection → `/contact?topic=mentor` | `mentorsPage.cta` |

### MentorCard 필드 (Decision D5)
이름, 직함(직업), 직장, 지역(location), **출신 cohort + 직함**(예: "Cohort 3 Mentee → Mentor" / "3기 멘티 → 현 멘토"), "View Profile" 버튼. **사진·별점 없음** — 이니셜 Avatar.

### Profile Dialog 필드
카드 필드 전체 + 소개(bio), 전문 분야 태그, LinkedIn 링크(있을 때).

### 검색 동작
- 대상: 현재 로케일 이름 + 다른 로케일 이름(한글·영문 이름 모두 검색되도록). 대소문자·앞뒤 공백 무시.
- 입력 즉시 필터링(`useDeferredValue`로 입력 지연 없이 처리). 검색어가 바뀌면 "Load more" 페이지를 초기화.
- industry / role / location 필터는 **UI 없음**. 데이터 필드만 예약.

---

## 6. Donate `/get-involved/donate`

**목적:** 후원 필요성과 활용 설명, 후원 유도.

| 순서 | 섹션 | 내용 | 데이터 |
|---|---|---|---|
| 1 | **Donation Hero** (photo) | 후원 메시지 + "Make a Donation" → `#donation-options` | `donatePage.hero` |
| 2 | **Why Donate** | 장학금·세미나·멘토십 운영 등 `[R]` | `donatePage.why` |
| 3 | **Donation Impact** | 금액별 영향 카드($25 / $50 / $100 / $250) `[S]` | `donationTier[]` |
| 4 | **How Funds Are Used** | 항목별 비율 막대 + 범례 `[S]` | `donatePage.fundUsage` |
| 5 | **Donation Options** `#donation-options` | DonationSelector (아래) | `donationTier[]` |
| 6 | **FAQ** | 세금 영수증 관련 답변 `[R]` (자선단체 등록 여부 미확인) | `faq[]` (group: `donate`) |

### DonationSelector (데모)
- 빈도 토글: 일시 후원 / 월 정기 (`role="radiogroup"`).
- 금액: 프리셋 4개(라디오 카드) + "Other" 직접 입력(CAD, 최소 $5, 최대 $10,000, 정수).
- 선택 시 해당 금액의 Impact 문구를 요약 영역에 표시.
- 선택 사항: 이름, 이메일(영수증 안내 문구용, 검증만).
- "Continue (Demo)" → `FormStatus variant="demo"`: "No payment was processed." 결제 연동 없음.

---

## 7. Events & News `/events-news`

**목적:** 활동 일정과 소식을 카테고리별로 탐색, 이벤트 참여 유도.

| 순서 | 섹션 | 내용 | 데이터 |
|---|---|---|---|
| 1 | **Page Header** (typography Hero) | 제목 + 소개 + "View Upcoming Events" → `#events` | `eventsPage.hero` |
| 2 | **Featured** | 대표 콘텐츠 1건 큰 카드(16:9) | `featured` 플래그 항목 |
| 3 | **Category Tabs** | All / Workshops / Events / Stories / News. 선택값은 `?category=`와 동기화(클라이언트). 아래 4·6 섹션 목록을 함께 필터링 | — |
| 4 | **Upcoming** `#events` | 예정 이벤트·워크숍 카드(3/2/1열), 날짜 오름차순, "Details & Register" → 상세 | `getEvents({ status: 'upcoming' })` |
| 5 | **Timeline** | 연도별 이벤트 제목, 과거 → 현재 → 예정 상태 표시 | `getEventTimeline()` |
| 6 | **Latest News & Stories** | 포스트 카드(3/2/1열), 날짜 내림차순 | `getPosts()` |
| 7 | **Past Events Recap** | 지난 이벤트 사진 카드 갤러리 + Lightbox | `getEvents({ status: 'past' })`의 `gallery` |
| 8 | **Load more** | 4·6·7 각 목록 하단, 6개 단위 | — |
| 9 | **Host or Request an Event** | Tabs: ① Host an Event(멘토용) ② Request an Event(Q&A) — 데모 폼 | `eventsPage.forms` |

- 카테고리 필터 결과가 비면 섹션별 EmptyState.
- 카테고리 매핑: Workshops·Events → `event.kind`, Stories·News → `post.kind`. "Workshops/Events" 탭 선택 시 6번 섹션은 EmptyState 대신 숨김, "Stories/News" 탭 선택 시 4·5·7 섹션 숨김.

### 데모 폼
- **Host an Event (멘토):** 이름*, 이메일*, 멘토 cohort(선택), 이벤트 유형(Workshop/Seminar/Networking/Other)*, 제목*, 희망 시기*, 형식(온/오프라인)*, 설명*(최대 1000자).
- **Request an Event (Q&A):** 이름*, 이메일*, 요청 주제*, 질문·요청 내용*(최대 1000자).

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

| 순서 | 섹션 | 내용 | 데이터 |
|---|---|---|---|
| 1 | **Page Header** (typography Hero) | 소개 + "Send Message (Demo)" → `#contact-form` | `contactPage.hero` |
| 2 | **Contact Information** | 카드: 이메일 `[R]`, 위치(Toronto, ON), SNS | `siteSettings` |
| 3 | **Contact Form** `#contact-form` | 이름*, 이메일*, 주제 select*(General / Mentorship / Become a Mentor / Donation / Event / Partnership), 메시지*(최대 2000자) | — |
| 4 | **Location** | 주소 텍스트 + 지도 placeholder(정적 블록, 외부 embed 없음) | `siteSettings.location` |
| 5 | **FAQ / Support** | Accordion | `faq[]` (group: `contact`) |

- `?topic=` 값(`general`, `mentorship`, `mentor`, `donation`, `event`, `partnership`)으로 주제를 미리 선택. 알 수 없는 값은 무시. hydration 후 `useSyncExternalStore`로 읽어 정적 렌더링 유지 (D24).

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
| Mentorship | Apply for Mentorship / Apply | `#apply` |
| Mentors | Become a Mentor | `/contact?topic=mentor` |
| Donate | Make a Donation | `#donation-options` |
| Events & News | View Upcoming Events | `#events` |
| Event 카드 | Details & Register | `/events-news/[slug]` |
| Contact | Send Message (Demo) | `#contact-form` |
| Footer Pre-CTA | Explore Mentorship / Donate | `/get-involved/mentorship` / `/get-involved/donate` |
| Floating | Contact | `/contact` |
