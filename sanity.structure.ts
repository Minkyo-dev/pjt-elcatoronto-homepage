import type {StructureResolver} from 'sanity/structure';

/** Studio sidebar, grouped the way the site is organised. */
export const structure: StructureResolver = (S) => {
  const list = (type: string, title: string) => S.documentTypeListItem(type).title(title);
  const singleton = (type: string, title: string) =>
    S.listItem().title(title).id(type).child(S.document().schemaType(type).documentId(type).title(title));
  /** A filtered list whose "+" button creates documents from the template with the same id (see sanity.config.ts). */
  const filtered = (id: string, title: string, type: string, filter: string, params: Record<string, string>) =>
    S.listItem()
      .id(id)
      .title(title)
      .schemaType(type)
      .child(
        S.documentTypeList(type)
          .title(title)
          .filter(`_type == $type && ${filter}`)
          .apiVersion('2025-02-19')
          .params({type, ...params})
          .initialValueTemplates([S.initialValueTemplateItem(id)]),
      );

  // Every item needs an explicit id: Sanity derives one from the title, which fails for Korean titles.
  const group = (id: string, title: string, items: Parameters<ReturnType<typeof S.list>['items']>[0]) =>
    S.listItem().id(id).title(title).child(S.list().id(id).title(title).items(items));

  return S.list()
    .id('root')
    .title('ELCA 콘텐츠')
    .items([
      group('mentoring', '멘토링', [
        list('mentor', '멘토'),
        list('mentee', '멘티 · 성공 사례(후기)'),
        list('expertise', '전문분야'),
        S.divider(),
        singleton('nextCohort', '다음 기수'),
      ]),
      group('events-news', 'Events & News', [
        list('event', '행사·워크숍 (멘토링 세션)'),
        list('post', '블로그 글 (전체)'),
        filtered('post-news', '└ 뉴스', 'post', 'kind == $kind', {kind: 'news'}),
        filtered('post-story', '└ 스토리', 'post', 'kind == $kind', {kind: 'story'}),
      ]),
      group('about', 'About ELCA', [
        list('stat', '임팩트 통계'),
        list('timelineEntry', '걸어온 길 (Our story)'),
        list('teamMember', '임원진'),
        list('report', '보고서 (재무·연차)'),
      ]),
      list('sponsor', '스폰서'),
    ]);
};
