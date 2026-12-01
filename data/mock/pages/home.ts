import type {HomePageDoc} from '@/types/pages';
import {designImages} from '../images';

// Copy and images follow the Figma home design (Home · Desktop · 1440, node 26:30).
const exploreMentorship = {label: {en: 'Explore Mentorship', ko: '멘토십 알아보기'}, href: '/get-involved/mentorship'};

export const homePage: HomePageDoc = {
  _id: 'homePage',
  _type: 'homePage',
  seo: {
    title: {en: 'Mentorship & Community for Young Leaders', ko: '청년 리더를 위한 멘토십 커뮤니티'},
    description: {
      en: 'ELCA connects students and young professionals in Toronto with mentors, events, and a supportive community.',
      ko: 'ELCA는 토론토의 학생과 청년을 멘토, 행사, 그리고 서로를 지지하는 커뮤니티와 연결합니다.',
    },
  },
  heroSlides: [
    {
      key: 'overview',
      kind: 'overview',
      eyebrow: {en: 'Mentorship · Leadership · Community', ko: '멘토십 · 리더십 · 커뮤니티'},
      title: {en: 'Connecting You with People Who Inspire Growth', ko: '성장을 이끌어 줄 사람들과 당신을 연결합니다'},
      body: {
        en: 'Connect with experienced professionals, explore career opportunities, and gain practical insights through meaningful mentorship.',
        ko: '경험 많은 현직자와 만나 커리어의 가능성을 살펴보고, 의미 있는 멘토십을 통해 실질적인 조언을 얻으세요.',
      },
      media: {type: 'image', image: designImages.heroMentorship},
      ctas: [exploreMentorship, {label: {en: 'Become a Mentee', ko: '멘티 신청하기'}, href: '/get-involved/mentorship#apply'}],
    },
    {
      key: 'mentor',
      kind: 'mentor',
      eyebrow: {en: 'For Mentors', ko: '멘토를 찾습니다'},
      title: {en: 'Your Experience Can Make a Difference', ko: '당신의 경험이 누군가의 변화가 됩니다'},
      body: {
        en: 'Join our mentor community and turn your professional experience into practical guidance for someone exploring their future.',
        ko: '멘토 커뮤니티에 합류해, 나의 경험을 미래를 고민하는 누군가에게 실질적인 길잡이로 나눠 주세요.',
      },
      media: {type: 'image', image: designImages.heroMentors},
      ctas: [{label: {en: 'Become a Mentor', ko: '멘토 지원하기'}, href: '/get-involved/mentors#become-a-mentor'}],
    },
    {
      key: 'event',
      kind: 'event',
      isSample: true,
      eventSlug: 'winter-networking-night-2026',
      eyebrow: {en: 'Upcoming Event', ko: '다가오는 행사'},
      title: {en: 'Winter Networking Night', ko: '윈터 네트워킹 나이트'},
      body: {
        en: 'Meet mentors, alumni, and new friends on November 20 in Toronto.',
        ko: '11월 20일, 토론토에서 멘토와 선배, 새로운 친구들을 만나 보세요.',
      },
      // Replaced by the event's cover image in the repository.
      media: {type: 'image', image: designImages.heroEvent},
      ctas: [{label: {en: 'View Event Details', ko: '행사 자세히 보기'}, href: '/events-news/winter-networking-night-2026'}],
    },
  ],
  purpose: {
    title: {en: 'Find Support for Your Next Step', ko: '다음 걸음을 위한 든든한 지원'},
    body: {
      en: 'Whether you’re exploring career options or figuring out what comes next, ELCA connects you with volunteer mentors from different fields in Toronto’s Korean-Canadian community.',
      ko: '진로를 탐색하고 있든 다음 단계를 고민하고 있든, ELCA는 토론토 한인 커뮤니티의 다양한 분야 자원봉사 멘토와 당신을 연결합니다.',
    },
    image: designImages.purpose,
  },
  impact: {
    title: {en: 'Our Mentorship Community in Numbers', ko: '숫자로 보는 ELCA 멘토십 커뮤니티'},
  },
  mentorshipPreview: {
    title: {en: 'Six Months of Mentorship, One Conversation at a Time', ko: '대화로 채워 가는 6개월의 멘토십'},
    intro: {
      en: 'Get matched with a mentor based on your interests and goals.',
      ko: '관심사와 목표에 맞는 멘토와 연결됩니다.',
    },
    items: [
      {
        title: {en: 'Find your mentor', ko: '나에게 맞는 멘토 찾기'},
        body: {
          en: 'Tell us what you’re curious about. We’ll match you with a mentor who has experience in that area.',
          ko: '궁금한 분야를 알려 주세요. 그 분야의 경험이 있는 멘토와 연결해 드립니다.',
        },
      },
      {
        title: {en: 'Regular 1:1 Conversations', ko: '정기적인 1:1 대화'},
        body: {
          en: 'Meet regularly to ask questions, talk through decisions, and plan your next steps.',
          ko: '정기적으로 만나 질문하고, 고민을 나누고, 다음 단계를 계획합니다.',
        },
      },
      {
        title: {en: 'Learn with other mentees', ko: '다른 멘티와 함께 배우기'},
        body: {
          en: 'Get to know other mentees and share what you’re learning at workshops and events.',
          ko: '워크숍과 행사에서 다른 멘티를 만나 배운 것을 나눕니다.',
        },
      },
    ],
    cta: exploreMentorship,
  },
  testimonials: {
    title: {en: 'Hear from our Mentees', ko: '멘티들의 이야기'},
  },
  getInvolved: {
    title: {en: 'Find Your Place in the Community', ko: '커뮤니티에서 나의 자리를 찾아보세요'},
    cards: [
      {
        title: {en: 'Become a Mentee', ko: '멘티 되기'},
        body: {en: 'Apply for the next cohort and get matched with a mentor.', ko: '다음 기수에 지원하고 나에게 맞는 멘토를 만나 보세요.'},
        href: '/get-involved/mentorship',
        image: designImages.getInvolvedMentee,
      },
      {
        title: {en: 'Become a Mentor', ko: '멘토 되기'},
        body: {en: 'Share your experience with a student or young professional.', ko: '학생과 청년에게 나의 경험을 나눠 주세요.'},
        href: '/get-involved/mentors#become-a-mentor',
        image: designImages.getInvolvedMentor,
      },
      {
        title: {en: 'Donate', ko: '후원하기'},
        body: {en: 'Fund scholarships, workshops, and community events.', ko: '장학금과 워크숍, 커뮤니티 행사를 후원해 주세요.'},
        href: '/get-involved/donate',
        image: designImages.getInvolvedDonate,
      },
    ],
  },
  faq: {
    title: {en: 'Frequently Asked Questions', ko: '자주 묻는 질문'},
  },
};
