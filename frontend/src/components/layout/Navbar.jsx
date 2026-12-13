import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Indicator, Link, NavLink, useIndicator } from '@/components/motion';
import { BriefcaseMedical, Building2, Cross, FlaskConical, Globe, Home, Hospital, Info, LayoutGrid, Mail, Menu, Pill, Siren, Stethoscope, UserPlus, X } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { useAuth } from '@/features/auth/AuthProvider';
import { ButtonLink, Logo, cn } from '@/components/ui';
import { UserMenu } from './UserMenu';

/** App links — shown in the navbar once the user is signed in (also used by the footer). */
export const PUBLIC_NAV = [
  { to: '/doctors', key: 'nav.doctors', icon: Stethoscope },
  { to: '/hospitals', key: 'nav.hospitals', icon: Hospital },
  { to: '/clinics', key: 'nav.clinics', icon: Building2 },
  { to: '/labs', key: 'nav.labs', icon: FlaskConical },
  { to: '/pharmacies', key: 'nav.pharmacies', icon: Cross },
  { to: '/medicines', key: 'nav.medicines', icon: Pill },
];

/** Website links — shown to visitors who are not signed in. */
export const GUEST_NAV = [
  { to: '/', key: 'nav.home', icon: Home, end: true },
  { to: '/services', key: 'nav.services', icon: LayoutGrid },
  { to: '/about', key: 'nav.about', icon: Info },
  { to: '/contact', key: 'nav.contact', icon: Mail },
];

/** Semi-transparent (frosted glass) navbar; links depend on whether the user is signed in. */
export function Navbar() {
  const { t, lang, setLang } = useI18n();
  const { isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = isAuthenticated ? PUBLIC_NAV : GUEST_NAV;
  const [navRef, navRect] = useIndicator([pathname, isAuthenticated, lang]);
  const linkCls = ({ isActive }) =>
    cn(
      'relative z-10 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-medium transition-colors duration-300',
      isActive ? 'text-white' : 'text-[#0F2942]/80 hover:bg-white/60 hover:text-[#0284C7]',
    );

  return (
    <header
      className={cn(
        'vt-header sticky top-0 z-40 border-b backdrop-blur-xl backdrop-saturate-150 transition-colors',
        scrolled ? 'border-white/70 bg-white/75 shadow-card' : 'border-white/40 bg-white/45',
      )}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1840px] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav
          ref={navRef}
          className="relative ms-4 hidden items-center gap-1 rounded-full border border-white/80 bg-white/65 p-1 shadow-sm backdrop-blur-md xl:flex"
          aria-label="Main"
        >
          <Indicator rect={navRect} className="bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] shadow-glow" />
          {links.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={linkCls}>
              <n.icon className="h-[17px] w-[17px] shrink-0" aria-hidden />
              {t(n.key)}
            </NavLink>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-2">
          <Link
            to="/emergency"
            className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-danger hover:bg-danger/5 md:inline-flex"
          >
            <Siren className="h-4 w-4" />
            {t('nav.emergency')}
          </Link>

          {/* Language Switcher Pill: العربية | EN */}
          <div
            className="inline-flex items-center gap-1 rounded-full border border-white/80 bg-white/75 px-2.5 py-1.5 text-xs font-semibold shadow-sm backdrop-blur-md"
            role="group"
            aria-label={t('common.language')}
          >
            <Globe className="h-3.5 w-3.5 text-[#0284C7]" />
            <button
              type="button"
              onClick={() => setLang('ar')}
              className={cn(
                'rounded-full px-2 py-0.5 transition',
                lang === 'ar' ? 'bg-[#0284C7] text-white' : 'text-[#0F2942]/75 hover:text-[#0284C7]',
              )}
            >
              العربية
            </button>
            <span className="text-slate-300">|</span>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={cn(
                'rounded-full px-2 py-0.5 transition',
                lang === 'en' ? 'bg-[#0284C7] text-white' : 'text-[#0F2942]/75 hover:text-[#0284C7]',
              )}
            >
              EN
            </button>
          </div>

          {isAuthenticated ? (
            <UserMenu />
          ) : (
            <div className="hidden items-center gap-1.5 sm:flex">
              {/* providers register separately (documents + admin approval) — a quiet link, not a third button */}
              <Link
                to="/register/provider"
                className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-800/5 lg:inline-flex"
              >
                <BriefcaseMedical className="h-4 w-4" />
                {t('nav.forProviders')}
              </Link>
              <ButtonLink to="/login" variant="ghost" className="!text-brand-800 hover:!bg-brand-800/5">
                {t('nav.login')}
              </ButtonLink>
              <ButtonLink
                to="/register"
                className="!rounded-full !bg-gradient-to-r !from-[#0EA5E9] !to-[#0369A1] !text-white !shadow-[0_6px_18px_rgba(2,132,199,0.35)]"
              >
                <UserPlus className="h-4 w-4" />
                {t('nav.register')}
              </ButtonLink>
            </div>
          )}
          <button
            className="rounded-full p-2 text-brand-800 hover:bg-brand-800/5 xl:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={t('common.menu')}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="origin-top animate-scale-in border-t border-white/60 bg-white/90 backdrop-blur-xl xl:hidden">
          <nav className="mx-auto grid w-full max-w-[1840px] gap-1 px-4 py-3 sm:px-6 lg:px-8" aria-label="Mobile">
            {links.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className={(a) => cn(linkCls(a), a.isActive && 'bg-brand-800')}>
                <n.icon className="h-[18px] w-[18px] shrink-0" aria-hidden />
                {t(n.key)}
              </NavLink>
            ))}
            <NavLink to="/emergency" className="rounded-full px-4 py-2 text-sm font-semibold text-danger">
              {t('nav.emergency')}
            </NavLink>
            {!isAuthenticated && (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <ButtonLink to="/login" variant="outline">{t('nav.login')}</ButtonLink>
                <ButtonLink to="/register">{t('nav.register')}</ButtonLink>
                <Link to="/register/provider" className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-800/5">
                  <BriefcaseMedical className="h-4 w-4" />
                  {t('footer.joinProvider')}
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
