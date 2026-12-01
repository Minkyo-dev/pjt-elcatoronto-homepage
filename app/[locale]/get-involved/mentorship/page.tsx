import type {Metadata} from 'next';
import {getTranslations} from 'next-intl/server';
import {Section} from '@/components/layout/Section';
import {MenteeApply} from '@/components/pages/mentorship/MenteeApply';
import {CheckList} from '@/components/sections/CheckList';
import {CtaPanel} from '@/components/sections/CtaPanel';
import {FactList} from '@/components/sections/FactList';
import {RuledFeatureGrid} from '@/components/sections/RuledFeatureGrid';
import {SectionHeading} from '@/components/sections/SectionHeading';
import {SplitColumns} from '@/components/sections/SplitColumns';
import {SplitHero} from '@/components/sections/SplitHero';
import {StepList} from '@/components/sections/StepList';
import {TestimonialCard} from '@/components/sections/TestimonialCard';
import {getMentorshipPage} from '@/lib/content/pages';
import {getTestimonials} from '@/lib/content/testimonials';
import {assertLocale} from '@/lib/i18n/locale';
import {buildPageMetadata} from '@/lib/i18n/metadata';
import {cidAttrs} from '@/lib/utils/cid';

export async function generateMetadata({params}: PageProps<'/[locale]/get-involved/mentorship'>): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const page = await getMentorshipPage(locale);
  return buildPageMetadata({
    locale,
    path: '/get-involved/mentorship',
    title: page.seo.title,
    description: page.seo.description,
    image: page.hero.image,
  });
}

/** Figma "Mentorship · Source · 1440" (63:482). Stories and the next-cohort dates come from Sanity. */
export default async function MentorshipPage({params}: PageProps<'/[locale]/get-involved/mentorship'>) {
  const locale = assertLocale((await params).locale);
  const [page, stories, t] = await Promise.all([
    getMentorshipPage(locale),
    getTestimonials(locale, {authorType: 'mentee'}),
    getTranslations('Mentorship'),
  ]);
  const keyDates = [
    {label: t('nextCohort'), value: page.apply.nextCohort},
    ...(page.apply.deadline ? [{label: t('deadline'), value: page.apply.deadline}] : []),
  ];

  return (
    <>
      <SplitHero hero={page.hero} images={page.hero.image ? [page.hero.image] : []} cid="MSP-01" />

      <Section id="what-we-offer" labelledBy="offer-title" cid="MSP-02">
        <SectionHeading id="offer-title" eyebrow={page.offer.eyebrow} title={page.offer.title} intro={page.offer.summary} introSize="lead" spacing={24} cid="MSP-02-01" />
        <RuledFeatureGrid items={page.offer.benefits} icons={['compass', 'book', 'people', 'award']} cid="MSP-02-03" />
      </Section>

      <Section id="who-can-apply" labelledBy="eligibility-title" cid="MSP-04">
        <SplitColumns
          startWidth={368}
          endWidth={776}
          start={<SectionHeading id="eligibility-title" eyebrow={page.eligibility.eyebrow} title={page.eligibility.title} spacing={0} cid="MSP-04-01" />}
        >
          <CheckList items={page.eligibility.items} cid="MSP-04-02" />
        </SplitColumns>
      </Section>

      <Section id="application-phase" labelledBy="process-title" cid="MSP-05">
        <SplitColumns
          startWidth={368}
          endWidth={696}
          start={<SectionHeading id="process-title" eyebrow={page.process.eyebrow} title={page.process.title} spacing={0} cid="MSP-05-01" />}
        >
          <StepList steps={page.process.steps} cid="MSP-05-02" />
        </SplitColumns>
      </Section>

      <Section id="program-details" labelledBy="details-title" cid="MSP-06">
        <SectionHeading id="details-title" eyebrow={page.details.eyebrow} title={page.details.title} spacing={24} cid="MSP-06-01" />
        <FactList facts={page.details.items} cid="MSP-06-02" />
      </Section>

      <Section id="success-stories" labelledBy="stories-title" cid="MSP-08">
        <SectionHeading id="stories-title" eyebrow={page.stories.eyebrow} title={page.stories.title} cid="MSP-08-01" />
        <ul className="grid gap-6 lg:grid-cols-3" {...cidAttrs('MSP-08-02', 'StoryList')}>
          {stories.slice(0, 3).map((story) => (
            <li key={story._id}>
              <TestimonialCard testimonial={story} size="sm" cid="MSP-08-02a" />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="apply" labelledBy="apply-title" cid="MSP-09">
        <SplitColumns
          startWidth={600}
          endWidth={584}
          start={
            <div className="flex flex-col items-start gap-6">
              <SectionHeading id="apply-title" eyebrow={page.apply.eyebrow} title={page.apply.title} intro={page.apply.body} introSize="lead" spacing={0} cid="MSP-09-01" />
              <MenteeApply cid="MSP-09-04" dialogCid="MSP-11" />
            </div>
          }
        >
          <FactList facts={keyDates} layout="stack" emphasis="base" cid="MSP-09-02" />
        </SplitColumns>
      </Section>

      <CtaPanel id="prefooter" block={page.cta} cid="GLB-03" />
    </>
  );
}
