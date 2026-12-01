import type {AboutPageDoc} from '@/types/pages';
import {aboutDesignImages} from '../images';

// Copy and images follow the Figma About design (About ELCA · Desktop · 1440, node 41:2809).
export const aboutPage: AboutPageDoc = {
  _id: 'aboutPage',
  _type: 'aboutPage',
  seo: {
    title: {en: 'About ELCA', ko: 'ELCA 소개'},
    description: {
      en: 'Learn about ELCA’s purpose, mission, story, and the team behind our mentorship community.',
      ko: 'ELCA의 목적과 미션, 걸어온 길, 그리고 멘토십 커뮤니티를 이끄는 사람들을 소개합니다.',
    },
  },
  hero: {
    eyebrow: {en: 'About ELCA', ko: 'ELCA 소개'},
    title: {en: 'A Community Built on Mentorship', ko: '멘토십으로 이어진 커뮤니티'},
    body: {
      en: 'Entrepreneurial Leadership Canada (ELCA) is a Toronto-based nonprofit that connects students and young professionals with mentors who can help them build confidence and take their next steps.',
      ko: 'ELCA(Entrepreneurial Leadership Canada)는 토론토에 기반을 둔 비영리 단체로, 학생과 청년이 자신감을 키우고 다음 걸음을 내디딜 수 있도록 멘토와 연결합니다.',
    },
    cta: {label: {en: 'Get Involved', ko: '참여하기'}, href: '/get-involved/mentorship'},
    images: [aboutDesignImages.heroCareerConversation, aboutDesignImages.heroCommunityCollaboration],
  },
  purpose: {
    title: {en: 'Why We Exist', ko: '우리가 존재하는 이유'},
    body: {
      en: 'It can be hard to figure out your next career step when you don’t know who to ask. ELCA brings people from different generations and industries together so you can talk to someone who’s faced similar questions.',
      ko: '누구에게 물어야 할지 모르면 다음 커리어 걸음을 정하기 어렵습니다. ELCA는 다양한 세대와 분야의 사람들을 연결해, 비슷한 고민을 먼저 겪어 본 사람과 이야기할 수 있게 합니다.',
    },
  },
  missionVision: [
    {
      title: {en: 'Vision', ko: '비전'},
      body: {
        en: 'A community where every young person has someone to learn from and can one day share what they’ve learned with someone else.',
        ko: '모든 청년이 배울 수 있는 누군가를 만나고, 언젠가 배운 것을 다른 누군가에게 나눌 수 있는 커뮤니티.',
      },
    },
    {
      title: {en: 'What We Talk About', ko: '함께 나누는 이야기'},
      body: {
        en: 'Thinking about a new field? Getting ready for your first interview? Bring whatever’s on your mind. We’ll talk through your options and help you find a next step that feels right for you.',
        ko: '새로운 분야를 고민하고 있나요? 첫 면접을 준비하고 있나요? 어떤 고민이든 가져오세요. 함께 선택지를 살펴보고 나에게 맞는 다음 걸음을 찾도록 돕겠습니다.',
      },
    },
  ],
  story: {
    eyebrow: {en: 'Our Story', ko: '걸어온 길'},
    title: {en: 'From a Small Circle to a Growing Community', ko: '작은 모임에서 함께 자라는 커뮤니티로'},
  },
  team: {
    eyebrow: {en: 'Leadership & Team', ko: '운영진'},
    title: {en: 'The People Behind ELCA', ko: 'ELCA를 이끄는 사람들'},
    intro: {
      en: 'Profiles below are samples and will be replaced with the actual team.',
      ko: '아래 프로필은 샘플이며 실제 운영진 정보로 교체될 예정입니다.',
    },
  },
  cta: {
    title: {en: 'ELCA’s Financial Reports', ko: 'ELCA 재무 보고서'},
    body: {
      en: 'See how ELCA uses its resources to support mentorship and community programs.',
      ko: 'ELCA가 멘토십과 커뮤니티 프로그램을 위해 자원을 어떻게 쓰는지 확인하세요.',
    },
    ctas: [
      {label: {en: 'View Reports', ko: '보고서 보기'}, href: '/about/reports'},
      {label: {en: 'Donate', ko: '후원하기'}, href: '/get-involved/donate'},
    ],
  },
};
