import {defineField, defineType} from 'sanity';
import {localizedRules} from './objects/localized';

/** Expertise tags shared by mentors. Each tag is entered once, in both languages, and picked on the mentor form. */
export const expertise = defineType({
  name: 'expertise',
  title: '전문분야 (Expertise)',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: '이름 (Name) *',
      description: '필수. 영어·한국어 중 하나만 입력해도 됩니다.',
      type: 'localeString',
      validation: localizedRules(true),
    }),
  ],
  orderings: [
    {title: '이름 (EN)', name: 'nameAsc', by: [{field: 'name.en', direction: 'asc'}]},
    {title: '이름 (한국어)', name: 'nameKoAsc', by: [{field: 'name.ko', direction: 'asc'}]},
  ],
  preview: {
    select: {en: 'name.en', ko: 'name.ko'},
    prepare: ({en, ko}) => ({title: ko ?? en ?? '(이름 없음)', subtitle: ko && en ? en : undefined}),
  },
});
