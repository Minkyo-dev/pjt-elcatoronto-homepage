import type {Metadata} from 'next';
import {Section} from '@/components/layout/Section';
import {CardGrid} from '@/components/sections/CardGrid';
import {CtaPanel} from '@/components/sections/CtaPanel';
import {HistoryTimeline} from '@/components/sections/HistoryTimeline';
import {SectionHeading} from '@/components/sections/SectionHeading';
import {SplitHero} from '@/components/sections/SplitHero';
import {SplitIntro} from '@/components/sections/SplitIntro';
import {TeamGrid} from '@/components/sections/TeamGrid';
import {getAboutPage} from '@/lib/content/pages';
import {getTeamMembers} from '@/lib/content/team';
import {getHistory} from '@/lib/content/timeline';
import {assertLocale} from '@/lib/i18n/locale';
import {buildPageMetadata} from '@/lib/i18n/metadata';

export async function generateMetadata({params}: PageProps<'/[locale]/about'>): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const page = await getAboutPage(locale);
  return buildPageMetadata({locale, path: '/about', title: page.seo.title, description: page.seo.description});
}

/** Figma "About ELCA · Desktop · 1440" (41:2809). History and team come from Sanity. */
export default async function AboutPage({params}: PageProps<'/[locale]/about'>) {
  const locale = assertLocale((await params).locale);
  const [page, history, team] = await Promise.all([getAboutPage(locale), getHistory(locale), getTeamMembers(locale)]);

  return (
    <>
      <SplitHero hero={page.hero} images={page.hero.images} cid="ABT-01" />

      <Section id="purpose" labelledBy="purpose-title" space={48} spaceBottom={58} cid="ABT-02">
        <SplitIntro id="purpose-title" title={page.purpose.title} body={page.purpose.body} cid="ABT-02-01" />
        <CardGrid cards={page.missionVision} columns={2} variant="outlined" icons={['vision', 'mission']} className="mt-10" cid="ABT-02-02" />
      </Section>

      <Section id="story" labelledBy="story-title" cid="ABT-04">
        <SectionHeading id="story-title" eyebrow={page.story.eyebrow} title={page.story.title} cid="ABT-04-01" />
        <HistoryTimeline entries={history} cid="ABT-04-02" />
      </Section>

      <Section id="team" labelledBy="team-title" space={64} cid="ABT-06">
        <SectionHeading id="team-title" eyebrow={page.team.eyebrow} title={page.team.title} intro={page.team.intro} introSize="lead" spacing={32} cid="ABT-06-01" />
        <TeamGrid members={team} cid="ABT-06-02" />
      </Section>

      <CtaPanel id="reports" block={page.cta} variants={['primary']} cid="ABT-09" />
    </>
  );
}
