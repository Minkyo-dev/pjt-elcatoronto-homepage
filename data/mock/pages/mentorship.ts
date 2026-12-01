import type {MentorshipPageDoc} from '@/types/pages';
import {mentorshipDesignImages} from '../images';

// Copy and images follow the Figma Mentorship design (Mentorship · Source · 1440, node 63:482).
// "\n" marks a line break the design makes by hand; Korean copy wraps naturally.
export const mentorshipPage: MentorshipPageDoc = {
  _id: 'mentorshipPage',
  _type: 'mentorshipPage',
  seo: {
    title: {en: 'Mentorship Program', ko: '멘토십 프로그램'},
    description: {
      en: 'Learn how ELCA’s mentorship program works, who can apply, and what you will gain.',
      ko: 'ELCA 멘토십 프로그램의 진행 방식과 지원 자격, 기대할 수 있는 성장을 안내합니다.',
    },
  },
  hero: {
    eyebrow: {en: 'Mentorship', ko: '멘토십'},
    title: {en: 'Mentorship That Meets You Where You Are', ko: '지금의 나에게 맞는 멘토십'},
    body: {
      en: 'Get matched with a mentor based on your interests and goals.\nExplore your next steps alongside peers who are figuring out theirs, too.',
      ko: '관심 분야와 목표에 맞는 멘토와 연결되세요. 같은 고민을 하는 동료들과 함께 다음 걸음을 찾아갑니다.',
    },
    cta: {label: {en: 'Apply for Mentorship', ko: '멘토십 신청하기'}, href: '#apply'},
    image: mentorshipDesignImages.hero,
  },
  offer: {
    needsReview: true,
    title: {en: 'What We Offer', ko: '프로그램 소개'},
    summary: {
      en: 'New cohorts start in January and July. You’ll meet one-on-one with your mentor and join workshops, seminars, and community events with other mentees.',
      ko: '새 기수는 매년 1월과 7월에 시작합니다. 멘토와 1:1로 만나고, 다른 멘티들과 함께 워크숍, 세미나, 커뮤니티 행사에 참여합니다.',
    },
    benefits: [
      {
        icon: 'compass',
        title: {en: 'Career Guidance', ko: '커리어 가이드'},
        body: {
          en: 'Explore career paths, ask questions, and plan your next steps\nwith your mentor.',
          ko: '멘토와 함께 커리어 경로를 살펴보고, 궁금한 것을 묻고, 다음 걸음을 계획합니다.',
        },
      },
      {
        icon: 'bookOpen',
        title: {en: 'Seminars & Workshops', ko: '세미나 & 워크숍'},
        body: {
          en: 'Learn from professionals in sessions on job searches, entrepreneurship, marketing, law, and accounting.',
          ko: '구직, 창업, 마케팅, 법률, 회계를 다루는 세션에서 현직자에게 배웁니다.',
        },
      },
      {
        icon: 'users',
        title: {en: 'Connections Beyond the Program', ko: '프로그램 이후에도 이어지는 관계'},
        body: {
          en: 'Get to know mentors, alumni, and fellow mentees\nyou can stay in touch with after the program.',
          ko: '프로그램이 끝난 뒤에도 연락할 수 있는 멘토, 선배, 동기들을 만납니다.',
        },
      },
      {
        icon: 'award',
        title: {en: 'Scholarships', ko: '장학금'},
        body: {
          en: 'Outstanding mentees may be considered for donor-funded scholarships.',
          ko: '우수 멘티는 후원금으로 마련된 장학금 대상자로 선정될 수 있습니다.',
        },
      },
    ],
  },
  eligibility: {
    isSample: true,
    eyebrow: {en: 'Who Can Apply', ko: '지원 자격'},
    title: {en: 'Is This Program for You?', ko: '이런 분께 추천합니다'},
    items: {
      en: [
        'High school and post-secondary students in the Greater Toronto Area',
        'Early-career professionals',
        'People interested in exploring entrepreneurship or leadership',
        'Participants who can commit to the full six-month program',
      ],
      ko: [
        '광역 토론토 지역의 고등학생 및 대학생',
        '커리어를 막 시작한 사회초년생',
        '창업이나 리더십을 탐색해 보고 싶은 분',
        '6개월 프로그램에 끝까지 참여할 수 있는 분',
      ],
    },
  },
  process: {
    isSample: true,
    eyebrow: {en: 'Application Phase', ko: '지원 절차'},
    title: {en: 'From Application to Graduation', ko: '지원부터 수료까지'},
    steps: [
      {title: {en: 'Applications Open', ko: '모집 시작'}, body: {en: 'Applications open each January and July.', ko: '매년 1월과 7월에 지원서를 받습니다.'}, duration: {en: 'Open for 2–3 weeks', ko: '2–3주간 접수'}},
      {title: {en: 'Apply', ko: '지원'}, body: {en: 'Tell us about your interests, goals, and availability.', ko: '관심 분야와 목표, 참여 가능한 일정을 알려 주세요.'}, duration: {en: 'About 15 minutes', ko: '약 15분'}},
      {title: {en: 'Mentor Matching', ko: '멘토 매칭'}, body: {en: 'We match you with a mentor based on your interests.', ko: '관심 분야를 바탕으로 멘토와 연결해 드립니다.'}, duration: {en: '1–2 weeks', ko: '1–2주'}},
      {title: {en: 'Kickoff', ko: '킥오프'}, body: {en: 'Meet your mentor and fellow mentees at the opening session.', ko: '오프닝 세션에서 멘토와 동기 멘티들을 만납니다.'}, duration: {en: '1 day', ko: '1일'}},
      {title: {en: 'Mentorship', ko: '멘토링'}, body: {en: 'Meet one-on-one with your mentor and take part in workshops and events.', ko: '멘토와 1:1로 만나고 워크숍과 행사에 참여합니다.'}, duration: {en: 'About 6 months', ko: '약 6개월'}},
      {title: {en: 'Graduation', ko: '수료'}, body: {en: 'Celebrate what you’ve learned and stay connected as an alum.', ko: '배운 것을 함께 축하하고, 수료 후에도 동문으로 이어집니다.'}, duration: {en: '1 day', ko: '1일'}},
    ],
  },
  details: {
    isSample: true,
    eyebrow: {en: 'Program Details', ko: '프로그램 정보'},
    title: {en: 'At a Glance', ko: '한눈에 보기'},
    items: [
      {label: {en: 'Duration', ko: '기간'}, value: {en: 'About 6 months', ko: '약 6개월'}},
      {label: {en: 'Format', ko: '방식'}, value: {en: 'One-on-one mentoring, online or in person', ko: '1:1 멘토링, 온라인 또는 대면'}},
      {label: {en: 'Frequency', ko: '빈도'}, value: {en: 'At least one mentor meeting per month', ko: '멘토와 최소 월 1회 만남'}},
      {label: {en: 'Cost', ko: '비용'}, value: {en: 'Free for mentees', ko: '멘티 무료'}},
    ],
  },
  stories: {
    eyebrow: {en: 'Success Stories', ko: '멘티 이야기'},
    title: {en: 'Mentees Who Took the First Step', ko: '첫걸음을 내디딘 멘티들'},
  },
  apply: {
    isSample: true,
    eyebrow: {en: 'Apply', ko: '지원하기'},
    title: {en: 'Apply for the Next Cohort', ko: '다음 기수에 지원하세요'},
    body: {
      en: 'Tell us about your interests, goals, and availability.\nThe application takes about 15 minutes.',
      ko: '관심 분야와 목표, 참여 가능한 일정을 알려 주세요. 지원서 작성에는 약 15분이 걸립니다.',
    },
    nextCohort: {en: 'Cohort 14 · Starts February 2027', ko: '14기 · 2027년 2월 시작'},
    deadline: {en: 'January 24, 2027', ko: '2027년 1월 24일'},
  },
  cta: {
    title: {en: 'Questions Before You Apply?', ko: '지원 전에 궁금한 점이 있나요?'},
    body: {
      en: 'If you’re unsure about eligibility, mentor matching, or the time commitment, we’re happy to help.',
      ko: '지원 자격, 멘토 매칭, 참여 시간이 궁금하다면 편하게 물어보세요.',
    },
    ctas: [
      {label: {en: 'Contact Us', ko: '문의하기'}, href: '/contact?topic=mentorship'},
      {label: {en: 'Donate', ko: '후원하기'}, href: '/get-involved/donate'},
    ],
  },
};
