import type {EventsPageDoc} from '@/types/pages';

// Copy follows the Figma Events & News design (Events & News · Source · 1440, node 67:4130).
// "\n" marks a line break the design makes by hand; Korean copy wraps naturally.
export const eventsPage: EventsPageDoc = {
  _id: 'eventsPage',
  _type: 'eventsPage',
  seo: {
    title: {en: 'Events & News', ko: '이벤트 & 소식'},
    description: {
      en: 'Upcoming workshops and events, and a look back at past events from ELCA.',
      ko: 'ELCA의 다가오는 워크숍과 행사, 지난 행사를 확인하세요.',
    },
  },
  // The design has no visible hero; the title is the page's screen-reader h1.
  hero: {
    title: {en: 'Events & News', ko: '이벤트 & 소식'},
    body: {en: 'Workshops, networking nights, and events from our community.', ko: '커뮤니티의 워크숍과 네트워킹 행사를 만나 보세요.'},
  },
  featured: {title: {en: 'Featured Event', ko: '주요 행사'}},
  upcoming: {title: {en: 'Upcoming Events & Workshops', ko: '다가오는 행사 & 워크숍'}},
  past: {title: {en: 'Past Events', ko: '지난 행사'}},
  forms: {
    title: {en: 'Host or Request an Event', ko: '행사 개설 제안 · 요청하기'},
    hostIntro: {
      en: 'Have something to share?\nPropose a workshop, seminar, or networking session you’d like to lead.',
      ko: '나누고 싶은 이야기가 있나요? 직접 진행하고 싶은 워크숍이나 세미나, 네트워킹 세션을 제안해 주세요.',
    },
    requestIntro: {
      en: 'Have a topic you want us to cover, or a question about an event?\nLet us know.',
      ko: '다뤄 줬으면 하는 주제나 행사에 대한 질문이 있다면 알려 주세요.',
    },
  },
  cta: {
    title: {en: 'Get to Know ELCA’s Mentorship Program', ko: 'ELCA 멘토십 프로그램을 알아보세요'},
    body: {
      en: 'Learn how to meet a mentor, explore your career options, and connect with other mentees.',
      ko: '멘토를 만나고, 커리어 선택지를 살펴보고, 다른 멘티들과 연결되는 방법을 알아보세요.',
    },
    ctas: [
      {label: {en: 'Explore Mentorship', ko: '멘토십 알아보기'}, href: '/get-involved/mentorship'},
      {label: {en: 'Donate', ko: '후원하기'}, href: '/get-involved/donate'},
    ],
  },
};
