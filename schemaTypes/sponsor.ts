import {defineField, defineType} from 'sanity';
import {flagFields} from './flags';

export const sponsor = defineType({
  name: 'sponsor',
  title: '스폰서 (Sponsor)',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: '이름 (Name) *',
      description: '로고가 없으면 이름이 표시됩니다. 로고가 있으면 대체 텍스트로 쓰입니다.',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'logo',
      title: '로고 (Logo)',
      description: '가로형 로고 권장 (투명 배경 PNG 또는 SVG).',
      type: 'image',
    }),
    defineField({
      name: 'url',
      title: '웹사이트 (URL)',
      description: '입력하면 로고/이름이 해당 사이트로 연결됩니다.',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'order',
      title: '정렬 순서 (Order)',
      description: '작은 숫자가 먼저 표시됩니다.',
      type: 'number',
      validation: (rule) => rule.integer(),
    }),
    ...flagFields(),
  ],
  orderings: [{title: '정렬 순서', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {
    select: {title: 'name', media: 'logo', order: 'order'},
    prepare: ({title, media, order}) => ({title, media, subtitle: order != null ? `#${order}` : undefined}),
  },
});
