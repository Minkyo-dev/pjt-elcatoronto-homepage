import {defineField, defineType} from 'sanity';
import {flagFields} from './flags';
import {localizedRules} from './objects/localized';

/**
 * Mentees appear on the site through their testimonials (home and mentorship pages).
 * Datasets can be publicly readable, so only store what the site shows — no contact details.
 */
export const mentee = defineType({
  name: 'mentee',
  title: '멘티 (Mentee)',
  type: 'document',
  groups: [
    {name: 'profile', title: '프로필', default: true},
    {name: 'settings', title: '노출 설정'},
  ],
  fields: [
    defineField({
      name: 'name',
      title: '표시 이름 (Display name)',
      description: '사이트에 그대로 표시됩니다. 성은 이니셜로 줄여 주세요. 예: "Seoyeon K." / "서연 K."',
      type: 'localeString',
      group: 'profile',
      validation: localizedRules(true),
    }),
    defineField({
      name: 'cohort',
      title: '기수 (Cohort)',
      type: 'number',
      group: 'profile',
      validation: (rule) => rule.integer().positive(),
    }),
    defineField({
      name: 'context',
      title: '소개 문구 (Context)',
      description: '이름 아래에 표시됩니다. 예: "고등학생" / "University student"',
      type: 'localeString',
      group: 'profile',
      validation: localizedRules(false),
    }),
    defineField({
      name: 'testimonial',
      title: '후기 (Testimonial)',
      description: '입력한 멘티만 홈·멘토십 페이지 후기 섹션에 노출됩니다.',
      type: 'localeText',
      group: 'profile',
      validation: localizedRules(false),
    }),
    defineField({
      name: 'order',
      title: '정렬 순서 (Order)',
      description: '작은 숫자가 먼저 표시됩니다.',
      type: 'number',
      group: 'settings',
      validation: (rule) => rule.required().integer(),
    }),
    ...flagFields('settings'),
  ],
  orderings: [
    {title: '정렬 순서', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]},
    {title: '기수 (최신순)', name: 'cohortDesc', by: [{field: 'cohort', direction: 'desc'}]},
  ],
  preview: {
    select: {en: 'name.en', ko: 'name.ko', cohort: 'cohort', context: 'context.ko', order: 'order', quote: 'testimonial.en'},
    prepare: ({en, ko, cohort, context, order, quote}) => ({
      title: [en, ko].filter(Boolean).join(' · ') || '(이름 없음)',
      subtitle: [order != null ? `#${order}` : null, cohort ? `${cohort}기` : null, context, quote ? '💬' : null]
        .filter(Boolean)
        .join('  '),
    }),
  },
});
