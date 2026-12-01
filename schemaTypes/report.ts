import {defineField, defineType} from 'sanity';
import {flagFields} from './flags';
import {localizedRules} from './objects/localized';

/** About › Reports (financial statements and annual reports). */
export const report = defineType({
  name: 'report',
  title: '보고서 (Report)',
  type: 'document',
  fields: [
    defineField({
      name: 'kind',
      title: '종류 (Kind) *',
      type: 'string',
      options: {
        list: [
          {title: '재무 보고서 (Financial)', value: 'financial'},
          {title: '연차 보고서 (Annual)', value: 'annual'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'financial',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      title: '연도 (Year) *',
      type: 'number',
      initialValue: () => new Date().getFullYear(),
      validation: (rule) => rule.required().integer().min(2000).max(2100),
    }),
    defineField({
      name: 'title',
      title: '제목 (Title) *',
      description: '예: "2025 재무제표" / "2025 Financial Statements"',
      type: 'localeString',
      validation: localizedRules(true),
    }),
    defineField({
      name: 'summary',
      title: '요약 (Summary)',
      type: 'localeText',
      validation: localizedRules(false),
    }),
    defineField({
      name: 'file',
      title: '파일 (PDF)',
      description: '업로드하면 사이트에 다운로드 버튼이 표시됩니다. 파일은 누구나 내려받을 수 있습니다.',
      type: 'file',
      options: {accept: 'application/pdf'},
    }),
    ...flagFields(),
  ],
  orderings: [{title: '연도 (최신순)', name: 'yearDesc', by: [{field: 'year', direction: 'desc'}]}],
  preview: {
    select: {en: 'title.en', ko: 'title.ko', kind: 'kind', year: 'year', file: 'file.asset'},
    prepare: ({en, ko, kind, year, file}) => ({
      title: ko ?? en ?? '(제목 없음)',
      subtitle: [year, kind === 'annual' ? '연차' : '재무', file ? 'PDF' : 'PDF 없음'].filter(Boolean).join(' · '),
    }),
  },
});
