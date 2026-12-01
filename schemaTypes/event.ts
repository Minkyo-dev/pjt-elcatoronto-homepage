import {defineArrayMember, defineField, defineType} from 'sanity';
import {flagFields} from './flags';
import {localizedRules} from './objects/localized';
import {uniqueContentSlug} from './slug';

/** Events and workshops. "Upcoming" vs "past" is computed on the site from the end time. */
export const event = defineType({
  name: 'event',
  title: '행사·워크숍 (Event)',
  type: 'document',
  groups: [
    {name: 'content', title: '내용', default: true},
    {name: 'schedule', title: '일정·장소'},
    {name: 'media', title: '사진'},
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
      description: '행사 주소 /events-news/<slug>. "Generate"로 영어 제목에서 만들 수 있습니다. 블로그 글과 겹치면 안 됩니다.',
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
          {title: '워크숍 (Workshop)', value: 'workshop'},
          {title: '행사 (Event)', value: 'event'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'event',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      title: '요약 (Summary) *',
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
      name: 'audience',
      title: '대상 (Audience)',
      type: 'localeString',
      group: 'content',
      validation: localizedRules(false),
    }),
    defineField({
      name: 'startsAt',
      title: '시작 (Starts at) *',
      description: '토론토 시간(America/Toronto) 기준입니다.',
      type: 'datetime',
      group: 'schedule',
      options: {timeStep: 15, displayTimeZone: 'America/Toronto', allowTimeZoneSwitch: false},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'endsAt',
      title: '종료 (Ends at) *',
      description: '종료 시각이 지나면 "지난 행사"로 바뀝니다.',
      type: 'datetime',
      group: 'schedule',
      options: {timeStep: 15, displayTimeZone: 'America/Toronto', allowTimeZoneSwitch: false},
      validation: (rule) =>
        rule.required().custom((endsAt: string | undefined, context) => {
          const startsAt = (context.document as {startsAt?: string} | undefined)?.startsAt;
          if (!endsAt || !startsAt) return true;
          return Date.parse(endsAt) >= Date.parse(startsAt) ? true : '종료가 시작보다 빠릅니다';
        }),
    }),
    defineField({
      name: 'location',
      title: '장소 (Location) *',
      type: 'object',
      group: 'schedule',
      fields: [
        defineField({
          name: 'mode',
          title: '방식',
          type: 'string',
          options: {
            list: [
              {title: '오프라인 (In person)', value: 'in-person'},
              {title: '온라인 (Online)', value: 'online'},
              {title: '하이브리드 (Hybrid)', value: 'hybrid'},
            ],
            layout: 'radio',
            direction: 'horizontal',
          },
          initialValue: 'in-person',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'label',
          title: '장소 표기',
          description: '예: "North York, Toronto" / "온라인 (Zoom)"',
          type: 'localeString',
          validation: localizedRules(true),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'capacity',
      title: '정원 (Capacity)',
      type: 'number',
      group: 'schedule',
      validation: (rule) => rule.integer().positive(),
    }),
    defineField({
      name: 'agenda',
      title: '진행 순서 (Agenda)',
      type: 'array',
      group: 'schedule',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'agendaItem',
          fields: [
            defineField({
              name: 'time',
              title: '시각',
              description: '24시간 형식, 예: 18:30',
              type: 'string',
              validation: (rule) => rule.required().regex(/^([01]\d|2[0-3]):[0-5]\d$/, {name: 'HH:MM'}),
            }),
            defineField({name: 'item', title: '내용', type: 'localeString', validation: localizedRules(true)}),
          ],
          preview: {
            select: {time: 'time', en: 'item.en', ko: 'item.ko'},
            prepare: ({time, en, ko}) => ({title: `${time ?? '--:--'}  ${ko ?? en ?? ''}`}),
          },
        }),
      ],
    }),
    defineField({
      name: 'coverImage',
      title: '커버 이미지 (Cover image) *',
      type: 'localizedImage',
      group: 'media',
      validation: (rule) => rule.required().assetRequired(),
    }),
    defineField({
      name: 'gallery',
      title: '행사 사진 (Gallery)',
      description: '지난 행사 페이지에 표시됩니다.',
      type: 'array',
      group: 'media',
      of: [defineArrayMember({type: 'localizedImage'})],
      options: {layout: 'grid'},
    }),
    defineField({
      name: 'featured',
      title: '대표 행사 (Featured)',
      description: '홈 상단 슬라이드와 Events & News 대표 카드 후보가 됩니다.',
      type: 'boolean',
      initialValue: false,
      group: 'settings',
    }),
    ...flagFields('settings'),
  ],
  orderings: [{title: '시작일 (최신순)', name: 'startsDesc', by: [{field: 'startsAt', direction: 'desc'}]}],
  preview: {
    select: {en: 'title.en', ko: 'title.ko', kind: 'kind', startsAt: 'startsAt', media: 'coverImage'},
    prepare: ({en, ko, kind, startsAt, media}) => ({
      title: ko ?? en ?? '(제목 없음)',
      subtitle: [kind === 'workshop' ? '워크숍' : '행사', startsAt?.slice(0, 10)].filter(Boolean).join(' · '),
      media,
    }),
  },
});
