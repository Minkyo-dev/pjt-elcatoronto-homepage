import {getTranslations} from 'next-intl/server';
import {Button} from '@/components/ui/Button';
import {PRIMARY_NAV, resolveNav} from '@/lib/navigation/site-nav';
import {cidAttrs} from '@/lib/utils/cid';
import {Container} from './Container';
import {DesktopNav} from './DesktopNav';
import {LanguageSwitcher} from './LanguageSwitcher';
import {Logo} from './Logo';
import {MobileNav} from './MobileNav';

/**
 * Floating pill header (Figma GLB-01). It takes 80px of flow (16px gap + 64px bar); a full-bleed first
 * section can slide underneath it with `-mt-header` (see HeroCarousel).
 */
export async function Header() {
  const [tCommon, tNav] = await Promise.all([getTranslations('Common'), getTranslations('Nav')]);
  const items = resolveNav(PRIMARY_NAV, (key) => tNav(key));

  return (
    <header className="pointer-events-none relative z-40 h-header pt-4">
      <a
        href="#main"
        className="pointer-events-auto sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-50 focus:rounded-button focus:bg-ink focus:px-4 focus:py-2 focus:text-on-dark"
      >
        {tCommon('skipToContent')}
      </a>
      <Container>
        <div
          className="pointer-events-auto flex h-16 items-center justify-between gap-4 rounded-full border border-hairline bg-surface ps-5 pe-3 shadow-float lg:-mx-4"
          {...cidAttrs('GLB-01', 'Header')}
        >
          <Logo label={tCommon('homeLabel')} cid="GLB-01-01" />
          <DesktopNav items={items} label={tNav('primaryLabel')} cid="GLB-01-02" />
          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitcher cid="GLB-01-03" />
            <Button href="/get-involved/donate" variant="accent" cid="GLB-01-04">
              {tNav('donate')}
            </Button>
          </div>
          <MobileNav items={items} title={tNav('mobileTitle')} openLabel={tNav('openMenu')} donateLabel={tNav('donate')} />
        </div>
      </Container>
    </header>
  );
}
