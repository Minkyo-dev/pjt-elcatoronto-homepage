import type {Metadata} from 'next';
import {Section} from '@/components/layout/Section';
import {DonationSelector} from '@/components/pages/donate/DonationSelector';
import {CardGrid} from '@/components/sections/CardGrid';
import {CtaPanel} from '@/components/sections/CtaPanel';
import {SectionHeading} from '@/components/sections/SectionHeading';
import {SplitHero} from '@/components/sections/SplitHero';
import {getDonationTiers} from '@/lib/content/donation';
import {getDonatePage} from '@/lib/content/pages';
import {assertLocale} from '@/lib/i18n/locale';
import {buildPageMetadata} from '@/lib/i18n/metadata';

export async function generateMetadata({params}: PageProps<'/[locale]/get-involved/donate'>): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const page = await getDonatePage(locale);
  return buildPageMetadata({
    locale,
    path: '/get-involved/donate',
    title: page.seo.title,
    description: page.seo.description,
    image: page.hero.image,
  });
}

/** Figma "Donate · Source · 1440" (65:3131). Donation tiers come from the content layer. */
export default async function DonatePage({params}: PageProps<'/[locale]/get-involved/donate'>) {
  const locale = assertLocale((await params).locale);
  const [page, tiers] = await Promise.all([getDonatePage(locale), getDonationTiers(locale)]);

  return (
    <>
      <SplitHero hero={page.hero} images={page.hero.image ? [page.hero.image] : []} cid="DON-01" />

      <Section id="why-donate" labelledBy="why-title" cid="DON-02">
        <SectionHeading id="why-title" eyebrow={page.why.eyebrow} title={page.why.title} intro={page.why.body} introSize="lead" spacing={24} cid="DON-02-01" />
        <CardGrid cards={page.why.points} columns={3} variant="tile" icons={['award', 'book', 'people']} cid="DON-02-03" />
      </Section>

      <Section id="donation-options" labelledBy="options-title" cid="DON-05">
        <SectionHeading id="options-title" eyebrow={page.options.eyebrow} title={page.options.title} intro={page.options.intro} introSize="lead" cid="DON-05-01" />
        <DonationSelector tiers={tiers} cid="DON-05-02" />
      </Section>

      <CtaPanel id="prefooter" block={page.cta} cid="GLB-03" />
    </>
  );
}
