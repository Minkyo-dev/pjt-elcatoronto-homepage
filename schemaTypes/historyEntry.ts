import {defineField, defineType} from 'sanity';
import {flagFields} from './flags';
import {localizedRules} from './objects/localized';

/** About › Our story timeline. Type name matches `HistoryEntryDoc['_type']`. */
export const historyEntry = defineType({
  name: 'timelineEntry',
  title: '걸어온 길 (Our story)',
  type: 'document',
  fields: [
    defineField({
      name: 'year',
      title: '연도 (Year) *',
      type: 'number',
      validation: (rule) => rule.required().integer().min(1900).max(2100),
    }),
    defineField({
      name: 'title',
      title: '제목 (Title) *',
      type: 'localeString',
      validation: localizedRules(true),
    }),
    defineField({
      name: 'body',
      title: '내용 (Body)',
      type: 'localeText',
      validation: localizedRules(false),
    }),
    defineField({
      name: 'order',
      title: '정렬 순서 (Order)',
      description: '같은 연도에 항목이 여러 개일 때만 필요합니다. 기본은 연도순입니다.',
      type: 'number',
      validation: (rule) => rule.integer(),
    }),
    ...flagFields(),
  ],
  orderings: [{title: '연도', name: 'yearAsc', by: [{field: 'year', direction: 'asc'}, {field: 'order', direction: 'asc'}]}],
  preview: {
    select: {year: 'year', en: 'title.en', ko: 'title.ko'},
    prepare: ({year, en, ko}) => ({title: `${year ?? '----'}  ${ko ?? en ?? ''}`}),
  },
});
