import {defineField, defineType} from 'sanity';
import {flagFields} from './flags';
import {localizedRules} from './objects/localized';
import {uniqueContentSlug} from './slug';

export const post = defineType({
  name: 'post',
  title: '블로그 글 (Post)',
  type: 'document',
  groups: [
    {name: 'content', title: '내용', default: true},
    {name: 'settings', title: '노출 설정'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: '제목 (Title) *',
      type: 'localeString',
      group: 'content',
      validation: localizedRules(true),
    }),
    defineField({
      name: 'slug',
      title: '주소 (Slug) *',
      description: '글 주소 /events-news/<slug>. "Generate"로 영어 제목에서 만들 수 있습니다. 행사와 겹치면 안 됩니다.',
      type: 'slug',
      group: 'content',
      options: {source: 'title.en', maxLength: 96, isUnique: uniqueContentSlug},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'kind',
      title: '분류 (Kind) *',
      type: 'string',
      group: 'content',
      options: {
        list: [
          {title: '뉴스 (News)', value: 'news'},
          {title: '스토리 (Story)', value: 'story'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'news',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: '게시일 (Published at) *',
      type: 'datetime',
      group: 'content',
      options: {displayTimeZone: 'America/Toronto', allowTimeZoneSwitch: false},
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'coverImage',
      title: '커버 이미지 (Cover image) *',
      type: 'localizedImage',
      group: 'content',
      validation: (rule) => rule.required().assetRequired(),
    }),
    defineField({
      name: 'excerpt',
      title: '요약 (Excerpt) *',
      description: '목록 카드에 표시되는 한두 문장.',
      type: 'localeText',
      group: 'content',
      validation: localizedRules(true),
    }),
    defineField({
      name: 'body',
      title: '본문 (Body) *',
      type: 'localeBlockContent',
      group: 'content',
      validation: localizedRules(true),
    }),
    defineField({
      name: 'author',
      title: '작성자 (Author)',
      type: 'localeString',
      group: 'content',
      validation: localizedRules(false),
    }),
    defineField({
      name: 'featured',
      title: '대표 콘텐츠 (Featured)',
      description: 'Events & News 상단 대표 카드 후보가 됩니다.',
      type: 'boolean',
      initialValue: false,
      group: 'settings',
    }),
    ...flagFields('settings'),
  ],
  orderings: [{title: '게시일 (최신순)', name: 'publishedDesc', by: [{field: 'publishedAt', direction: 'desc'}]}],
  preview: {
    select: {en: 'title.en', ko: 'title.ko', kind: 'kind', date: 'publishedAt', media: 'coverImage'},
    prepare: ({en, ko, kind, date, media}) => ({
      title: ko ?? en ?? '(제목 없음)',
      subtitle: [kind === 'story' ? '스토리' : '뉴스', date?.slice(0, 10)].filter(Boolean).join(' · '),
      media,
    }),
  },
});
