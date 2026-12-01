import type {ContactPageDoc} from '@/types/pages';
import {contactDesignImages} from '../images';

// Copy and images follow the Figma Contact design (Contact · Source · 1440, node 68:5828).
// "\n" marks a line break the design makes by hand; Korean copy wraps naturally.
export const contactPage: ContactPageDoc = {
  _id: 'contactPage',
  _type: 'contactPage',
  seo: {
    title: {en: 'Contact Us', ko: '문의하기'},
    description: {
      en: 'Get in touch with ELCA about mentorship, events, donations, or partnerships.',
      ko: '멘토십, 행사, 후원, 파트너십에 대해 ELCA에 문의하세요.',
    },
  },
  hero: {
    eyebrow: {en: 'Contact ELCA', ko: 'ELCA 문의'},
    title: {en: 'Let’s Start a Conversation', ko: '편하게 이야기 나눠요'},
    body: {
      en: 'Have a question about mentorship, volunteering, partnerships, or events?\nWe’d love to hear from you.',
      ko: '멘토십, 자원봉사, 파트너십, 행사에 대해 궁금한 점이 있나요? 언제든 연락 주세요.',
    },
    image: contactDesignImages.hero,
  },
  info: {
    title: {en: 'Ways to Reach Us', ko: '연락 방법'},
    image: contactDesignImages.community,
  },
  form: {
    title: {en: 'Send Us a Message', ko: '메시지 보내기'},
    intro: {
      en: 'Tell us what’s on your mind, and we’ll get back to you by email.',
      ko: '궁금한 점을 남겨 주시면 이메일로 답변드리겠습니다.',
    },
  },
  cta: {
    title: {en: 'Curious About Mentorship?', ko: '멘토십이 궁금한가요?'},
    body: {
      en: 'See how the program works and what to expect before you apply.',
      ko: '지원하기 전에 프로그램이 어떻게 진행되는지, 무엇을 기대할 수 있는지 확인하세요.',
    },
    ctas: [
      {label: {en: 'Explore Mentorship', ko: '멘토십 알아보기'}, href: '/get-involved/mentorship'},
      {label: {en: 'Donate', ko: '후원하기'}, href: '/get-involved/donate'},
    ],
  },
};
