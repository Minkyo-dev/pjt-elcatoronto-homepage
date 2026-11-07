import {defineField, defineType, type Rule} from 'sanity';

/**
 * Field-level localization objects. Stored as `{en, ko}` — the same shape as `Localized<T>` in
 * types/common.ts. A blank language falls back to the other one on the site
 * (lib/sanity/client.ts fills a blank `en` from `ko`; `localize()` falls back from `ko` to `en`).
 */

const LOCALES = [
  {id: 'en', title: 'English'},
  {id: 'ko', title: '한국어'},
] as const;

export const localeString = defineType({
  name: 'localeString',
  title: 'Localized string',
  type: 'object',
  options: {columns: 2},
  fields: LOCALES.map(({id, title}) => defineField({name: id, title, type: 'string'})),
});

export const localeText = defineType({
  name: 'localeText',
  title: 'Localized text',
  type: 'object',
  fields: LOCALES.map(({id, title}) => defineField({name: id, title, type: 'text', rows: 4})),
});

/** Rich text limited to what components/ui/RichText.tsx renders: paragraphs, h2/h3, lists, bold/italic, links. */
const blockContent = {
  type: 'array' as const,
  of: [
    {
      type: 'block' as const,
      styles: [
        {title: '본문 (Normal)', value: 'normal'},
        {title: '제목 (H2)', value: 'h2'},
        {title: '소제목 (H3)', value: 'h3'},
      ],
      lists: [
        {title: '글머리 기호', value: 'bullet'},
        {title: '번호 목록', value: 'number'},
      ],
      marks: {
        decorators: [
          {title: 'Bold', value: 'strong'},
          {title: 'Italic', value: 'em'},
        ],
        annotations: [
          {
            name: 'link',
            title: '링크',
            type: 'object',
            fields: [
              defineField({
                name: 'href',
                title: 'URL',
                description: '외부 주소(https://…) 또는 사이트 경로(/en/about)',
                type: 'url',
                validation: (rule) => rule.uri({allowRelative: true, scheme: ['http', 'https', 'mailto']}),
              }),
            ],
          },
        ],
      },
    },
  ],
};

export const localeBlockContent = defineType({
  name: 'localeBlockContent',
  title: 'Localized rich text',
  type: 'object',
  fields: LOCALES.map(({id, title}) => defineField({name: id, title, ...blockContent})),
});

/** Image with localized alt text. Read on the site as `ImageAsset` (types/common.ts). */
export const localizedImage = defineType({
  name: 'localizedImage',
  title: 'Image',
  type: 'image',
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: '대체 텍스트 (Alt text)',
      description: '사진에 무엇이 보이는지 짧게 설명해 주세요. 화면 낭독기 사용자에게 읽힙니다.',
      type: 'localeString',
    }),
    defineField({name: 'credit', title: '출처·저작자 (Credit)', type: 'string'}),
  ],
});

type LocalizedValue = {en?: unknown; ko?: unknown} | undefined;

function isBlank(value: unknown): boolean {
  if (value === undefined || value === null) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.length === 0;
  return false;
}

/**
 * `required`: at least one language must be filled (error).
 * Either way, filling only one language is a warning — the site shows that language for both.
 */
export function localizedRules(required: boolean) {
  return (rule: Rule) => [
    ...(required
      ? [
          rule.custom((value: LocalizedValue) =>
            isBlank(value?.en) && isBlank(value?.ko) ? '필수 항목입니다 — 영어 또는 한국어를 입력하세요 (Required)' : true,
          ),
        ]
      : []),
    rule
      .custom((value: LocalizedValue) => {
        if (isBlank(value?.en) === isBlank(value?.ko)) return true;
        return isBlank(value?.ko)
          ? '한국어가 비어 있으면 영어로 표시됩니다 (Korean falls back to English)'
          : '영어가 비어 있으면 한국어로 표시됩니다 (English falls back to Korean)';
      })
      .warning(),
  ];
}
