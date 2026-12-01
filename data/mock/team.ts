import type {Localized} from '@/types/common';
import type {TeamMemberDoc} from '@/types/people';
import {teamPhotos} from './images';

// Names, titles, and affiliations follow the Figma About design (ABT-06, node 41:2976).
// The portraits are the design's placeholder photos, hence `isSample`.
const member = (
  order: number,
  name: Localized,
  title: Localized,
  affiliation: string,
  photo: TeamMemberDoc['photo'],
): TeamMemberDoc => ({
  _id: `teamMember.${order}`,
  _type: 'teamMember',
  isSample: true,
  order,
  name,
  title,
  affiliation: {en: affiliation, ko: affiliation},
  photo,
});

const director = {en: 'Director', ko: '이사'};
const honoraryDirector = {en: 'Honorary Director', ko: '명예 이사'};

export const team: TeamMemberDoc[] = [
  member(1, {en: 'Allen Chung (알렌정)', ko: '알렌정 (Allen Chung)'}, {en: 'President & Director', ko: '회장 겸 이사'}, 'ALC21 Inc. / NordHive', teamPhotos.allenChung),
  member(2, {en: 'Jackie Ha (하태웅)', ko: '하태웅 (Jackie Ha)'}, director, 'OTI Lumionics', teamPhotos.jackieHa),
  member(3, {en: 'Peter Kim (김도연)', ko: '김도연 (Peter Kim)'}, director, 'Wealthy Millennials Inc.', teamPhotos.peterKim),
  member(4, {en: 'Claire Hyun (현은주)', ko: '현은주 (Claire Hyun)'}, director, 'Ashley Furniture', teamPhotos.claireHyun),
  member(5, {en: 'Steve Kim (김영상)', ko: '김영상 (Steve Kim)'}, honoraryDirector, 'Ever Young Clinic', teamPhotos.steveKim),
  member(6, {en: 'Su Yun Lee (이수연)', ko: '이수연 (Su Yun Lee)'}, honoraryDirector, 'Five Star Construction LTD', teamPhotos.suYunLee),
];
