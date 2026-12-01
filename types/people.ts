import type {DocBase, ImageAsset, Localized, Resolved} from './common';

export type TeamMemberDoc = DocBase & {
  _type: 'teamMember';
  name: Localized;
  title: Localized;
  /** Company or organization, shown under the title. */
  affiliation?: Localized;
  bio?: Localized;
  photo?: ImageAsset;
  order: number;
};
export type TeamMember = Resolved<TeamMemberDoc>;

export type TestimonialDoc = DocBase & {
  _type: 'testimonial';
  quote: Localized;
  name: Localized;
  authorType: 'mentee' | 'mentor';
  cohort?: number;
  context?: Localized;
  order: number;
};
export type Testimonial = Resolved<TestimonialDoc>;

/** A mentee as stored in Sanity. Only mentees with a testimonial are shown on the site. */
export type MenteeDoc = DocBase & {
  _type: 'mentee';
  name: Localized;
  cohort?: number;
  context?: Localized;
  testimonial?: Localized;
  order: number;
};
