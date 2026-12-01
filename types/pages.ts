import type {
  Card,
  Cta,
  CtaBlock,
  DocBase,
  Flags,
  ImageAsset,
  Localized,
  PageHero,
  Resolved,
  SectionIntro,
  Seo,
} from './common';

export type SiteSettingsDoc = DocBase & {
  _type: 'siteSettings';
  orgName: string;
  orgFullName: Localized;
  description: Localized;
  contact: Flags & {email: string; location: Localized};
  social: Flags & {facebook?: string; linkedin?: string};
  preFooterCta: CtaBlock;
  newsletter: {title: Localized; body: Localized};
};
export type SiteSettings = Resolved<SiteSettingsDoc> & {currentYear: number};

export type HeroSlideKind = 'overview' | 'mentor' | 'event';
export type HeroSlide = Flags & {
  key: string;
  kind: HeroSlideKind;
  eyebrow?: Localized;
  title: Localized;
  body: Localized;
  media: {type: 'image' | 'video'; image: ImageAsset; videoUrl?: string};
  ctas: Cta[];
  /** kind 'event': the repository swaps in this event's cover image and links the first CTA to it. */
  eventSlug?: string;
};
export type HeroSlideView = Resolved<HeroSlide>;

/** Whole card links to `href`. */
export type GetInvolvedCard = {title: Localized; body: Localized; href: string; image: ImageAsset};
export type GetInvolvedCardView = Resolved<GetInvolvedCard>;

export type HomePageDoc = DocBase & {
  _type: 'homePage';
  seo: Seo;
  heroSlides: HeroSlide[];
  purpose: {title: Localized; body: Localized; image: ImageAsset};
  impact: SectionIntro;
  mentorshipPreview: SectionIntro & {items: Card[]; cta: Cta};
  testimonials: SectionIntro;
  getInvolved: SectionIntro & {cards: GetInvolvedCard[]};
  faq: SectionIntro;
};
export type HomePage = Resolved<HomePageDoc>;

export type AboutPageDoc = DocBase & {
  _type: 'aboutPage';
  seo: Seo;
  /** `images`: the hero photo pair (wide, then tall). */
  hero: PageHero & {images: ImageAsset[]};
  purpose: {title: Localized; body: Localized};
  /** Vision and mission cards, in display order. */
  missionVision: Card[];
  story: SectionIntro;
  team: SectionIntro;
  /** Closing green panel (reports). */
  cta: CtaBlock;
};
export type AboutPage = Resolved<AboutPageDoc>;

export type ReportsPageDoc = DocBase & {_type: 'reportsPage'; seo: Seo; hero: PageHero; cta: CtaBlock};
export type ReportsPage = Resolved<ReportsPageDoc>;

export type MentorshipPageDoc = DocBase & {
  _type: 'mentorshipPage';
  seo: Seo;
  hero: PageHero;
  offer: SectionIntro & Flags & {summary: Localized; benefits: Card[]};
  eligibility: SectionIntro & Flags & {items: Localized<string[]>};
  process: SectionIntro & Flags & {steps: {title: Localized; body: Localized; duration?: Localized}[]};
  details: SectionIntro & Flags & {items: {label: Localized; value: Localized}[]};
  stories: SectionIntro;
  apply: SectionIntro & Flags & {body: Localized; nextCohort: Localized; deadline: Localized};
  /** Closing green panel (Figma GLB-03 on this page). */
  cta: CtaBlock;
};
export type MentorshipPage = Resolved<MentorshipPageDoc>;

export type MentorsPageDoc = DocBase & {
  _type: 'mentorsPage';
  seo: Seo;
  hero: PageHero;
  directory: SectionIntro;
  cta: CtaBlock;
};
export type MentorsPage = Resolved<MentorsPageDoc>;

export type DonatePageDoc = DocBase & {
  _type: 'donatePage';
  seo: Seo;
  hero: PageHero;
  why: SectionIntro & Flags & {body: Localized; points: Card[]};
  options: SectionIntro;
  /** Closing green panel (Figma GLB-03 on this page). */
  cta: CtaBlock;
};
export type DonatePage = Resolved<DonatePageDoc>;

export type EventsPageDoc = DocBase & {
  _type: 'eventsPage';
  seo: Seo;
  hero: PageHero;
  /** Label in the featured photo card. */
  featured: SectionIntro;
  upcoming: SectionIntro;
  past: SectionIntro;
  forms: SectionIntro & {hostIntro: Localized; requestIntro: Localized};
  /** Closing green panel (Figma GLB-03 on this page). */
  cta: CtaBlock;
};
export type EventsPage = Resolved<EventsPageDoc>;

export type ContactPageDoc = DocBase & {
  _type: 'contactPage';
  seo: Seo;
  hero: PageHero;
  /** "Ways to reach us"; the photo sits under the email and location (Figma CON-02). */
  info: SectionIntro & {image: ImageAsset};
  form: SectionIntro;
  /** Closing green panel (Figma GLB-03 on this page). */
  cta: CtaBlock;
};
export type ContactPage = Resolved<ContactPageDoc>;
