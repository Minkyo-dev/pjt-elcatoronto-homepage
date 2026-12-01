import {defineField, defineType} from 'sanity';
import {flagFields} from './flags';
import {localizedRules} from './objects/localized';

/** Singleton (document ID `nextCohort`): the "Apply" box on the mentorship page. */
export const nextCohort = defineType({
  name: 'nextCohort',
  title: '다음 기수 (Next cohort)',
  type: 'document',
  groups: [
    {name: 'content', title: '내용', default: true},
    {name: 'settings', title: '노출 설정'},
  ],
  fields: [
    defineField({
      name: 'label',
      title: '다음 기수 (Next cohort) *',
      description: '멘토십 페이지 지원 안내에 표시됩니다. 예: "14기 · 2027년 2월 시작" / "Cohort 14 · Starts February 2027"',
      type: 'localeString',
      group: 'content',
      validation: localizedRules(true),
    }),
    defineField({
      name: 'deadline',
      title: '지원 마감 (Application deadline)',
      description: '예: "2027년 1월 31일" / "January 31, 2027"',
      type: 'localeString',
      group: 'content',
      validation: localizedRules(false),
    }),
    ...flagFields('settings'),
  ],
  preview: {
    select: {en: 'label.en', ko: 'label.ko'},
    prepare: ({en, ko}) => ({title: '다음 기수', subtitle: ko ?? en}),
  },
});
