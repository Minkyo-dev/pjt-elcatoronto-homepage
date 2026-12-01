import type {Metadata} from 'next';
import {getTranslations} from 'next-intl/server';
import {Section} from '@/components/layout/Section';
import {ContactForm} from '@/components/pages/contact/ContactForm';
import {CtaPanel} from '@/components/sections/CtaPanel';
import {SectionHeading} from '@/components/sections/SectionHeading';
import {SplitColumns} from '@/components/sections/SplitColumns';
import {SplitHero} from '@/components/sections/SplitHero';
import {ImageFrame} from '@/components/ui/ImageFrame';
import {SocialMark} from '@/components/ui/SocialMark';
import {getContactPage} from '@/lib/content/pages';
import {getSiteSettings} from '@/lib/content/site';
import {assertLocale} from '@/lib/i18n/locale';
import {buildPageMetadata} from '@/lib/i18n/metadata';
import {cidAttrs} from '@/lib/utils/cid';

export async function generateMetadata({params}: PageProps<'/[locale]/contact'>): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const page = await getContactPage(locale);
  return buildPageMetadata({locale, path: '/contact', title: page.seo.title, description: page.seo.description});
}

/** Figma "Contact · Source · 1440" (68:5828). Email, location, and social links come from site settings (Sanity). */
export default async function ContactPage({params}: PageProps<'/[locale]/contact'>) {
  const locale = assertLocale((await params).locale);
  const [page, settings, t, tFooter, tCommon] = await Promise.all([
    getContactPage(locale),
    getSiteSettings(locale),
    getTranslations('Contact'),
    getTranslations('Footer'),
    getTranslations('Common'),
  ]);
  const socials = [
    {network: 'facebook' as const, href: settings.social.facebook, label: tFooter('facebook')},
    {network: 'linkedin' as const, href: settings.social.linkedin, label: tFooter('linkedin')},
  ].filter((social): social is {network: 'facebook' | 'linkedin'; href: string; label: string} => Boolean(social.href));

  return (
    <>
      <SplitHero hero={page.hero} images={page.hero.image ? [page.hero.image] : []} photoShape="landscape-short" cid="CON-01" />

      <Section id="contact-form" labelledBy="contact-form-title" space={112} spaceBottom={38} cid="CON-03">
        <SplitColumns
          startWidth={368}
          endWidth={776}
          start={<SectionHeading id="contact-form-title" title={page.form.title} intro={page.form.intro} introSize="lead" spacing={0} cid="CON-03-01" />}
        >
          <ContactForm cid="CON-03-02" />
        </SplitColumns>
      </Section>

      <Section id="contact-info" labelledBy="contact-info-title" cid="CON-02">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
          <div className="flex flex-col justify-between gap-10 lg:w-92 lg:shrink-0">
            <SectionHeading id="contact-info-title" title={page.info.title} spacing={0} cid="CON-02-01" />
            <div className="flex flex-col gap-3" {...cidAttrs('CON-02-02c', 'SocialCard')}>
              <h3 className="text-lead font-bold text-ink">{t('social')}</h3>
              <ul className="flex flex-col gap-3">
                {socials.map((social) => (
                  <li key={social.network}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-8 items-center gap-3 font-semibold text-ink underline-offset-4 hover:underline"
                    >
                      <SocialMark network={social.network} size="sm" />
                      {social.label}
                      <span className="sr-only"> {tCommon('opensInNewTab')}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-10">
            <ul className="grid gap-10 sm:grid-cols-2" {...cidAttrs('CON-02-02', 'InfoCards')}>
              <li className="flex flex-col gap-3" {...cidAttrs('CON-02-02a', 'EmailCard')}>
                <h3 className="text-lead font-bold text-ink">{t('email')}</h3>
                <a href={`mailto:${settings.contact.email}`} className="font-semibold break-all text-ink underline-offset-4 hover:underline">
                  {settings.contact.email}
                </a>
              </li>
              <li className="flex flex-col gap-3" {...cidAttrs('CON-02-02b', 'LocationCard')}>
                <h3 className="text-lead font-bold text-ink">{t('location')}</h3>
                <p className="text-ink-muted">{settings.contact.location}</p>
              </li>
            </ul>
            <ImageFrame image={page.info.image} ratio="752/300" sizes="(min-width: 1024px) 47rem, 100vw" radius="card" cid="CON-02-03" />
          </div>
        </div>
      </Section>

      <CtaPanel id="prefooter" block={page.cta} variants={['secondary', 'primary']} cid="GLB-03" />
    </>
  );
}
