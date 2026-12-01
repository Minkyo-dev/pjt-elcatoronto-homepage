import type {ReportsPageDoc} from '@/types/pages';

export const reportsPage: ReportsPageDoc = {
  _id: 'reportsPage',
  _type: 'reportsPage',
  seo: {
    title: {en: 'Reports', ko: '보고서'},
    description: {en: 'Financial statements and annual reports from ELCA.', ko: 'ELCA의 재무제표와 연차 보고서입니다.'},
  },
  hero: {
    eyebrow: {en: 'About ELCA', ko: 'ELCA 소개'},
    title: {en: 'Reports & Transparency', ko: '보고서와 투명성'},
    body: {
      en: 'Explore our financial statements and annual reports to see how ELCA is funded and what we do throughout the year.',
      ko: '재무제표와 연차 보고서에서 ELCA의 재원과 한 해 동안의 활동을 확인하세요.',
    },
  },
  cta: {
    title: {en: 'Questions About Our Reports?', ko: '보고서에 대해 궁금한 점이 있나요?'},
    body: {
      en: 'If you’d like to know more about our finances or programs, we’d be happy to hear from you.',
      ko: '재정이나 프로그램에 대해 더 알고 싶다면 언제든 연락 주세요.',
    },
    ctas: [
      {label: {en: 'Contact Us', ko: '문의하기'}, href: '/contact'},
      {label: {en: 'Donate', ko: '후원하기'}, href: '/get-involved/donate'},
    ],
  },
};
