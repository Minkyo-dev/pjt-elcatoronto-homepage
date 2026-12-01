import type {Metadata} from 'next';
import {Section} from '@/components/layout/Section';
import {MentorDirectory} from '@/components/pages/mentors/MentorDirectory';
import {CTASection} from '@/components/sections/CTASection';
import {SectionHeading} from '@/components/sections/SectionHeading';
import {SplitHero} from '@/components/sections/SplitHero';
import {getMentors} from '@/lib/content/mentors';
import {getMentorsPage} from '@/lib/content/pages';
import {assertLocale} from '@/lib/i18n/locale';
import {buildPageMetadata} from '@/lib/i18n/metadata';

export async function generateMetadata({params}: PageProps<'/[locale]/get-involved/mentors'>): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const page = await getMentorsPage(locale);
  return buildPageMetadata({locale, path: '/get-involved/mentors', title: page.seo.title, description: page.seo.description});
}

/**
 * Figma "Mentors · Source · 1440" (64:1502). Mentors come from Sanity.
 * The design ends with its own "Become a Mentor" row, so there is no site-wide CtaPanel here.
 */
export default async function MentorsPage({params}: PageProps<'/[locale]/get-involved/mentors'>) {
  const locale = assertLocale((await params).locale);
  const [page, mentors] = await Promise.all([getMentorsPage(locale), getMentors(locale)]);

  return (
    <>
      <SplitHero hero={page.hero} images={page.hero.image ? [page.hero.image] : []} photoShape="square" cid="MTR-01" />

      <Section id="directory" labelledBy="directory-title" cid="MTR-03">
        <MentorDirectory
          mentors={mentors}
          label={page.directory.title}
          heading={<SectionHeading id="directory-title" title={page.directory.title} intro={page.directory.intro} introSize="lead" spacing={0} cid="MTR-03-01" />}
          cid="MTR-03"
          dialogCid="MTR-05"
        />
      </Section>

      <CTASection id="become-a-mentor" block={page.cta} cid="MTR-04" />
    </>
  );
}
