import {defineField} from 'sanity';

/** SAMPLE / Needs-review badges on the site (types/common.ts `Flags`). Pass the field group, if the type has groups. */
export function flagFields(group?: string) {
  return [
    defineField({
      name: 'isSample',
      title: '샘플 데이터 (Sample)',
      description: '켜면 사이트에 "Sample" 배지가 붙습니다. 실제 정보로 교체하면 끄세요.',
      type: 'boolean',
      initialValue: false,
      group,
    }),
    defineField({
      name: 'needsReview',
      title: '검토 필요 (Needs review)',
      description: '켜면 사이트에 "Needs review" 배지가 붙습니다.',
      type: 'boolean',
      initialValue: false,
      group,
    }),
  ];
}
