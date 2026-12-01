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
};
