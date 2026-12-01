import {defineField, defineType} from 'sanity';
import {flagFields} from './flags';
import {localizedRules} from './objects/localized';

export const STAT_GROUPS = [
  {title: '홈 (Home)', value: 'home'},
] as const;

/** Impact numbers on the home page. `group` stays so another page can get its own set later. */
export const stat = defineType({
  name: 'stat',
  title: '임팩트 통계 (Impact stat)',
  type: 'document',
  groups: [
    {name: 'content', title: '내용', default: true},
    {name: 'settings', title: '노출 설정'},
  ],
  fields: [
    defineField({
      name: 'group',
      title: '표시 페이지 (Page) *',
      type: 'string',
      group: 'content',
      options: {list: [...STAT_GROUPS], layout: 'radio', direction: 'horizontal'},
      initialValue: 'home',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'value',
      title: '숫자 (Value) *',
      description: '그대로 표시됩니다. 예: "12", "~200" / "약 200", "40+"',
      type: 'localeString',
      group: 'content',
      validation: localizedRules(true),
    }),
    defineField({
      name: 'label',
      title: '설명 (Label) *',
      description: '예: "완료된 기수" / "Cohorts completed"',
      type: 'localeString',
      group: 'content',
      validation: localizedRules(true),
    }),
    defineField({
      name: 'description',
      title: '부가 설명 (Description)',
      type: 'localeText',
      group: 'content',
      validation: localizedRules(false),
    }),
    defineField({
      name: 'order',
      title: '정렬 순서 (Order)',
      description: '같은 페이지 안에서 작은 숫자가 먼저 표시됩니다.',
      type: 'number',
      group: 'settings',
      validation: (rule) => rule.integer(),
    }),
    ...flagFields('settings'),
  ],
  orderings: [{title: '정렬 순서', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {
    select: {value: 'value.ko', valueEn: 'value.en', label: 'label.ko', labelEn: 'label.en', group: 'group', order: 'order'},
    prepare: ({value, valueEn, label, labelEn, group, order}) => ({
      title: `${value ?? valueEn ?? ''}  ${label ?? labelEn ?? ''}`.trim() || '(내용 없음)',
      subtitle: [group === 'home' ? '홈' : group, order != null ? `#${order}` : null].filter(Boolean).join(' · '),
    }),
  },
});
