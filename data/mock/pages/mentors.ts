import type {MentorsPageDoc} from '@/types/pages';
import {mentorsDesignImages} from '../images';

const becomeMentor = {label: {en: 'Become a Mentor', ko: '멘토 지원하기'}, href: '/contact?topic=mentor'};

// Copy and images follow the Figma Mentors design (Mentors · Source · 1440, node 64:1502).
export const mentorsPage: MentorsPageDoc = {
  _id: 'mentorsPage',
  _type: 'mentorsPage',
  seo: {
    title: {en: 'Mentors', ko: '멘토'},
    description: {
      en: 'Browse ELCA mentors by name and learn how to become a mentor.',
      ko: 'ELCA 멘토를 이름으로 찾아보고, 멘토로 참여하는 방법을 확인하세요.',
    },
  },
  hero: {
    eyebrow: {en: 'Mentors', ko: '멘토'},
    title: {en: 'Meet Your ELCA Mentors', ko: 'ELCA 멘토를 만나 보세요'},
    body: {
      en: 'Get to know the professionals, entrepreneurs, and former ELCA mentees who share what they’ve learned along the way.',
      ko: '현직자와 창업가, 그리고 ELCA 멘티 출신으로 자신이 배운 것을 나누는 멘토들을 소개합니다.',
    },
    cta: becomeMentor,
    image: mentorsDesignImages.hero,
  },
  directory: {
    title: {en: 'All Mentors', ko: '전체 멘토'},
    intro: {en: 'Search by name in English or Korean.', ko: '영문 또는 한글 이름으로 검색할 수 있어요.'},
  },
  cta: {
    title: {en: 'Become a Mentor', ko: '멘토로 함께해 주세요'},
    body: {
      en: 'Share what you’ve learned and help someone see what’s possible for their next step.',
      ko: '배운 것을 나누고, 누군가가 다음 걸음의 가능성을 볼 수 있도록 도와주세요.',
    },
    ctas: [becomeMentor],
  },
};
