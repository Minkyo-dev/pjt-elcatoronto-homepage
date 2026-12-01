import type {HistoryEntryDoc} from '@/types/misc';

// Copy follows the Figma About design (ABT-04, node 41:2891). Facts still need confirming with ELCA.
const entry = (order: number, year: number, title: HistoryEntryDoc['title'], body: HistoryEntryDoc['body']): HistoryEntryDoc => ({
  _id: `history.${year}`,
  _type: 'timelineEntry',
  group: 'history',
  order,
  year,
  needsReview: true,
  title,
  body,
});

export const history: HistoryEntryDoc[] = [
  entry(1, 2019, {en: 'Our First Mentoring Session', ko: '첫 멘토링 세션'}, {
    en: 'ELCA became a Canadian nonprofit and held its first mentoring session in Toronto.',
    ko: 'ELCA가 캐나다 비영리 단체로 출범하고 토론토에서 첫 멘토링 세션을 열었습니다.',
  }),
  entry(2, 2020, {en: 'Our First Cohort', ko: '첫 기수'}, {
    en: 'We welcomed our first cohort and hosted a résumé and career workshop for around 100 people.',
    ko: '첫 기수를 맞이하고, 약 100명이 참여한 이력서·커리어 워크숍을 열었습니다.',
  }),
  entry(3, 2021, {en: 'Two Cohorts a Year', ko: '연 2회 기수 운영'}, {
    en: 'ELCA began welcoming new mentees each January and July.',
    ko: '매년 1월과 7월에 새 멘티를 맞이하기 시작했습니다.',
  }),
  entry(4, 2023, {en: 'Mentors from More Fields', ko: '더 다양한 분야의 멘토'}, {
    en: 'Mentors from more fields joined ELCA, giving mentees more people to learn from.',
    ko: '더 많은 분야의 멘토가 합류해 멘티가 배울 수 있는 사람이 늘었습니다.',
  }),
  entry(5, 2024, {en: 'Five Years of ELCA', ko: 'ELCA 5주년'}, {
    en: 'ELCA marked five years and was approved for support from the Korean consulate and the Overseas Koreans Agency.',
    ko: 'ELCA가 5주년을 맞았고, 주토론토 총영사관과 재외동포청의 지원 대상으로 선정되었습니다.',
  }),
  entry(6, 2026, {en: 'Our 13th Mentorship Cohort', ko: '13기 멘토십'}, {
    en: 'ELCA welcomed its 13th cohort. Since our founding, around 180 mentees have completed the program.',
    ko: 'ELCA가 13기를 맞이했습니다. 설립 이후 약 180명의 멘티가 프로그램을 수료했습니다.',
  }),
];
