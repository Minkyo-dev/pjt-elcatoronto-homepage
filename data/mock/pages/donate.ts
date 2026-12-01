import type {DonatePageDoc} from '@/types/pages';
import {donateDesignImages} from '../images';

// Copy and images follow the Figma Donate design (Donate · Source · 1440, node 65:3131).
// "\n" marks a line break the design makes by hand; Korean copy wraps naturally.
export const donatePage: DonatePageDoc = {
  _id: 'donatePage',
  _type: 'donatePage',
  seo: {
    title: {en: 'Donate', ko: '후원하기'},
    description: {
      en: 'Support ELCA scholarships, workshops, and community programs.',
      ko: 'ELCA의 장학금, 워크숍, 커뮤니티 프로그램을 후원해 주세요.',
    },
  },
  hero: {
    eyebrow: {en: 'Donate', ko: '후원'},
    title: {en: 'Help Keep Mentorship Free', ko: '멘토십이 계속 무료일 수 있도록'},
    body: {
      en: 'Your gift helps students and early-career professionals access free mentorship, practical workshops, and a supportive community.',
      ko: '여러분의 후원은 학생과 사회초년생이 무료 멘토십과 실용적인 워크숍, 든든한 커뮤니티를 만날 수 있도록 돕습니다.',
    },
    cta: {label: {en: 'Make a Donation', ko: '후원하기'}, href: '#donation-options'},
    image: donateDesignImages.hero,
  },
  why: {
    needsReview: true,
    eyebrow: {en: 'Why Donate', ko: '후원이 필요한 이유'},
    title: {en: 'What Your Gift Supports', ko: '후원금이 하는 일'},
    body: {
      en: 'ELCA is run by volunteers. Donations help fund scholarships, workshops, and events for our mentorship community.',
      ko: 'ELCA는 자원봉사자가 운영합니다. 후원금은 멘토십 커뮤니티를 위한 장학금, 워크숍, 행사에 쓰입니다.',
    },
    points: [
      {icon: 'award', title: {en: 'Scholarships', ko: '장학금'}, body: {en: 'Recognize mentees who show\noutstanding growth.', ko: '뛰어난 성장을 보여 준 멘티를 격려합니다.'}},
      {
        icon: 'bookOpen',
        title: {en: 'Seminars & Workshops', ko: '세미나 & 워크숍'},
        body: {en: 'Bring in speakers to share practical advice on careers and entrepreneurship.', ko: '커리어와 창업에 관한 실용적인 조언을 나눌 연사를 초청합니다.'},
      },
      {
        icon: 'users',
        title: {en: 'Community Events', ko: '커뮤니티 행사'},
        body: {en: 'Give mentees, mentors, and alumni a place to meet and stay connected.', ko: '멘티와 멘토, 선배들이 만나고 계속 이어질 수 있는 자리를 만듭니다.'},
      },
    ],
  },
  options: {
    eyebrow: {en: 'Donation Options', ko: '후원 방법'},
    title: {en: 'Choose Your Gift', ko: '후원 금액을 선택하세요'},
    intro: {en: 'This is a demo. No payment will be processed.', ko: '데모 화면입니다. 실제 결제는 진행되지 않습니다.'},
  },
  cta: {
    title: {en: 'Get to Know ELCA', ko: 'ELCA를 더 알아보세요'},
    body: {
      en: 'Learn how ELCA started and how our community supports students and early-career professionals\nthrough mentorship.',
      ko: 'ELCA가 어떻게 시작했는지, 그리고 우리 커뮤니티가 멘토십으로 학생과 사회초년생을 어떻게 돕는지 알아보세요.',
    },
    ctas: [{label: {en: 'About ELCA', ko: 'ELCA 소개'}, href: '/about'}],
  },
};
