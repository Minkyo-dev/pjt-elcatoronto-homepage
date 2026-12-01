import {defineField, defineType} from 'sanity';
import {flagFields} from './flags';
import {localizedRules} from './objects/localized';

/** About › Leadership & team (임원진). */
export const teamMember = defineType({
  name: 'teamMember',
  title: '임원진 (Team member)',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: '이름 (Name) *',
      type: 'localeString',
      validation: localizedRules(true),
    }),
    defineField({
      name: 'title',
      title: '직책 (Title) *',
      description: '예: "회장" / "President"',
      type: 'localeString',
      validation: localizedRules(true),
    }),
    defineField({
      name: 'affiliation',
      title: '소속 (Affiliation)',
      description: '회사나 기관. 카드에서 직책 아래에 표시됩니다. 예: "OTI Lumionics"',
      type: 'localeString',
      validation: localizedRules(false),
    }),
    defineField({
      name: 'bio',
      title: '소개 (Bio)',
      type: 'localeText',
      validation: localizedRules(false),
    }),
    defineField({
      name: 'photo',
      title: '사진 (Photo)',
      description: '가로가 조금 긴 카드(379×360)에 가운데 기준으로 잘려 표시됩니다. 얼굴이 사진 가운데에 오는 정사각형 사진을 권장합니다. 없으면 이니셜이 표시됩니다.',
      type: 'image',
      options: {hotspot: true},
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
    select: {en: 'name.en', ko: 'name.ko', title: 'title.ko', titleEn: 'title.en', media: 'photo'},
    prepare: ({en, ko, title, titleEn, media}) => ({
      title: [ko, en].filter(Boolean).join(' · ') || '(이름 없음)',
      subtitle: title ?? titleEn,
      media,
    }),
  },
});
