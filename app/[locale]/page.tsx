import type {Metadata} from 'next';
import {Section} from '@/components/layout/Section';
import {HeroCarousel} from '@/components/pages/home/HeroCarousel';
import {CardGrid} from '@/components/sections/CardGrid';
import {FAQSection} from '@/components/sections/FAQSection';
import {GetInvolvedCards} from '@/components/sections/GetInvolvedCards';
import {MediaFeature} from '@/components/sections/MediaFeature';
import {SectionHeading} from '@/components/sections/SectionHeading';
import {StatGrid} from '@/components/sections/StatGrid';
import {TestimonialScroller} from '@/components/sections/TestimonialScroller';
import {Button} from '@/components/ui/Button';
import {getFaqs} from '@/lib/content/faq';
import {getHomePage} from '@/lib/content/pages';
import {getStats} from '@/lib/content/stats';
import {getTestimonials} from '@/lib/content/testimonials';
import {assertLocale} from '@/lib/i18n/locale';
import {buildPageMetadata} from '@/lib/i18n/metadata';
import {CtaPanel} from '@/components/sections/CtaPanel';
import {getSiteSettings} from '@/lib/content/site';

export async function generateMetadata({params}: PageProps<'/[locale]'>): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const page = await getHomePage(locale);
  return buildPageMetadata({
    locale,
    path: '/',
    title: page.seo.title,
    description: page.seo.description,
    image: page.heroSlides[0]?.media.image,
  });
}

/** Figma "Home · Desktop · 1440" (26:30). Stats and testimonials come from Sanity, the hero's event slide from Sanity events. */
export default async function HomePage({params}: PageProps<'/[locale]'>) {
  const locale = assertLocale((await params).locale);
  const [page, stats, testimonials, faqs, settings] = await Promise.all([
    getHomePage(locale),
    getStats(locale, 'home'),
    getTestimonials(locale),
    getFaqs(locale, 'home'),
    getSiteSettings(locale),
  ]);

  return (
    <>
      <h1 className="sr-only">{page.seo.title}</h1>
      <HeroCarousel slides={page.heroSlides} cid="HOM-01" />

      <Section id="purpose" labelledBy="purpose-title" space={135} cid="HOM-03">
        <MediaFeature id="purpose-title" title={page.purpose.title} body={page.purpose.body} image={page.purpose.image} cid="HOM-03-01" />
      </Section>

      <Section id="impact" labelledBy="impact-title" space={115} cid="HOM-04">
        <SectionHeading id="impact-title" title={page.impact.title} align="center" cid="HOM-04-01" />
        <StatGrid stats={stats} icons={['statPeople', 'statGrowth', 'statLocation', 'statHeart']} cid="HOM-04-02" />
      </Section>

      <Section id="mentorship-preview" labelledBy="mentorship-preview-title" cid="HOM-05">
        <SectionHeading
          id="mentorship-preview-title"
          title={page.mentorshipPreview.title}
          intro={page.mentorshipPreview.intro}
          spacing={24}
          cid="HOM-05-01"
          action={
            <Button href={page.mentorshipPreview.cta.href} variant="secondary" cid="HOM-05-02">
              {page.mentorshipPreview.cta.label}
            </Button>
          }
        />
        <CardGrid cards={page.mentorshipPreview.items} columns={3} icons={['calendar']} cid="HOM-05-04" />
      </Section>

      <Section id="testimonials" labelledBy="testimonials-title" spaceBottom={112} cid="HOM-08">
        <SectionHeading id="testimonials-title" title={page.testimonials.title} cid="HOM-08-01" />
        <TestimonialScroller testimonials={testimonials} label={page.testimonials.title} controls="sides" cid="HOM-08-02" />
      </Section>

      <Section id="get-involved" labelledBy="get-involved-title" space={40} cid="HOM-09">
        <SectionHeading id="get-involved-title" title={page.getInvolved.title} align="center" spacing={24} cid="HOM-09-01" />
        <GetInvolvedCards cards={page.getInvolved.cards} cid="HOM-09-02" />
      </Section>

      <FAQSection intro={page.faq} faqs={faqs} cid="HOM-10" />

      <CtaPanel id="prefooter" block={settings.preFooterCta} cid="GLB-03" />
    </>
  );
}
