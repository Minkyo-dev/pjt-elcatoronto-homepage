import {getTranslations} from 'next-intl/server';
import {Link} from '@/lib/i18n/navigation';
import {FOOTER_EXPLORE, FOOTER_GET_INVOLVED, resolveNav, type NavLink} from '@/lib/navigation/site-nav';
import {cidAttrs} from '@/lib/utils/cid';
import type {SiteSettings} from '@/types/pages';
import {Container} from './Container';
import {Logo} from './Logo';
import {NewsletterForm} from './NewsletterForm';
import {PreFooterCta} from './PreFooterCta';

const columnTitleClass = 'text-sm/[1.3125rem] font-semibold text-on-dark-muted';
const footerLinkClass = 'underline-offset-4 hover:underline';
const SOCIAL_MARKS = {facebook: 'f', linkedin: 'in'} as const;

function FooterLinks({title, links, cid}: {title: string; links: NavLink[]; cid: string}) {
  return (
    <nav aria-label={title} className="flex flex-col gap-3 lg:w-40" {...cidAttrs(cid, 'FooterLinks')}>
      <h2 className={columnTitleClass}>{title}</h2>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.key}>
            <Link href={link.href} className={footerLinkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Pre-footer CTA (GLB-03), footer columns (GLB-04), and bottom bar (GLB-05). */
export async function Footer({settings}: {settings: SiteSettings}) {
  const [t, tNav, tCommon] = await Promise.all([
    getTranslations('Footer'),
    getTranslations('Nav'),
    getTranslations('Common'),
  ]);
  const socialLinks = (['facebook', 'linkedin'] as const).flatMap((network) => {
    const href = settings.social[network];
    return href ? [{network, href, label: t(network)}] : [];
  });

  return (
    <footer>
      <PreFooterCta block={settings.preFooterCta} />

      <div className="on-dark bg-ink text-on-dark">
        <Container className="flex flex-col gap-10 py-14 sm:grid sm:grid-cols-2 lg:flex lg:flex-row lg:gap-12" cid="GLB-04">
          <div className="flex flex-col gap-4 sm:col-span-2 lg:w-120" {...cidAttrs('GLB-04-01', 'FooterBrand')}>
            <Logo label={tCommon('homeLabel')} tone="dark" size="lg" />
            <p className="font-semibold">{settings.orgFullName}</p>
            <p className="text-on-dark-muted">{settings.description}</p>
            <p className="font-semibold">{settings.newsletter.title}</p>
            <NewsletterForm cid="GLB-04-05" />
          </div>

          <FooterLinks title={t('explore')} links={resolveNav(FOOTER_EXPLORE, (key) => tNav(key))} cid="GLB-04-02" />
          <FooterLinks title={t('getInvolved')} links={resolveNav(FOOTER_GET_INVOLVED, (key) => tNav(key))} cid="GLB-04-03" />

          <div className="flex flex-col gap-4 lg:w-60" {...cidAttrs('GLB-04-04', 'FooterContact')}>
            <h2 className={columnTitleClass}>{tNav('contact')}</h2>
            <p>
              <span className="sr-only">{t('email')}: </span>
              <a href={`mailto:${settings.contact.email}`} className={`font-semibold ${footerLinkClass}`}>
                {settings.contact.email}
              </a>
            </p>
            <ul aria-label={t('social')} className="flex gap-6">
              {socialLinks.map((link) => (
                <li key={link.network}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${link.label} ${tCommon('opensInNewTab')}`}
                    className={`text-lg font-bold ${footerLinkClass}`}
                  >
                    {SOCIAL_MARKS[link.network]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>

        <div className="border-t border-on-dark-line" {...cidAttrs('GLB-05', 'FooterBottomBar')}>
          <Container className="flex flex-col gap-3 py-6 text-sm/[1.3125rem] text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
            <p>{t('copyright', {year: settings.currentYear})}</p>
            <p>
              <Link href="/contact" className={footerLinkClass}>
                {t('privacy')} {t('privacyNote')}
              </Link>
            </p>
          </Container>
        </div>
      </div>
    </footer>
  );
}
