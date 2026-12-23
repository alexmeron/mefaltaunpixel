import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { stripLanguage } from '../i18n';
import { Sun, Moon, X, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSoulOverlay } from '../context/SoulOverlayContext';
import { SOCIAL } from '../data/social';
import { useTooltipLayer } from '../magma/ui/components/Tooltip/MagmaTooltipLayer';
import { TooltipGroup } from '../magma/ui/components/Tooltip/tooltipEngine';
import { daylightAt, guessCoords } from '../utils/daylight';
import tabs from '../magma/ui/components/Tabs/Tabs.module.css';
import { EmailLink } from './EmailLink';
import { HeaderTabs } from './HeaderTabs';
import { SettingsMenu, type ThemeChoice } from './SettingsMenu';
import styles from './Header.module.css';

const LogoIcon = () => (
  <svg width="26" height="36" viewBox="0 0 26 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M23.1158 26.587C23.1158 26.587 24.0287 26.7638 24.0755 27.5815C24.0755 27.5815 24.7543 25.0178 23.6307 23.3824C23.6307 23.3824 24.6607 23.8465 24.6607 24.7526C24.6607 24.7526 24.9884 21.4375 23.4903 20.1335C23.4903 20.1335 23.8882 19.9346 24.1925 20.3987C24.1925 20.3987 24.5905 17.8571 23.4903 16.6858C23.4903 16.6858 24.6607 16.7963 25.1055 16.0227C25.1055 16.0227 23.303 15.2271 23.2328 13.4369C23.1626 11.6468 23.6776 8.1548 21.6879 7.22656C21.8985 9.25985 21.2899 11.912 18.5746 10.6964C16.7253 9.87868 15.3208 7.40337 13.3077 9.63557C13.3077 9.63557 11.7628 7.80119 9.72625 9.45876C8.78992 10.2102 7.83019 11.5141 6.51933 11.2931C4.99779 11.05 4.64667 8.48632 4.62326 7.27076C4.62326 6.93925 2.84423 9.19355 2.53993 12.133C2.21221 15.0945 1.74405 15.5365 0.105469 16.1111C0.105469 16.1111 1.34611 17.5919 2.58674 16.5532C2.58674 16.5532 2.98468 17.8129 1.18225 18.7633C1.18225 18.7633 2.35266 19.4263 3.42944 17.9455C3.42944 17.9455 3.5933 19.7799 1.65041 21.2607C1.65041 21.2607 2.42288 21.9237 3.75715 20.5976C3.75715 20.5976 2.89105 23.0287 1.58019 23.9791C1.58019 23.9791 2.35266 24.4874 3.45285 23.6034C3.45285 23.6034 3.6167 25.7251 1.43974 27.3605C1.43974 27.3605 2.44629 28.5319 4.15509 26.8522C4.15509 26.8522 3.99124 29.1286 2.28243 29.5043C2.28243 29.5043 3.82738 30.3221 5.32551 28.996C5.32551 28.996 5.48936 30.3884 4.38918 31.1177C4.38918 31.1177 6.33206 31.3387 6.96408 30.1674C6.96408 30.1674 7.03431 31.7807 6.19161 32.2227C6.19161 32.2227 7.36202 33.5488 8.60266 31.847C8.60266 31.847 8.76652 33.1068 7.83019 33.4604C7.83019 33.4604 9.39854 34.4107 11.1776 33.0184C11.1776 33.0184 11.6457 35.2948 13.2843 34.9191C13.2843 34.9191 12.5821 33.372 13.2843 32.4217C13.2843 32.4217 14.3845 33.0184 13.8227 33.9687C13.8227 33.9687 15.0633 33.9687 15.3676 32.488C15.3676 32.488 16.4678 33.9687 18.1766 33.3057C18.1766 33.3057 17.1701 32.4217 17.6382 31.4713C17.6382 31.4713 18.9491 32.3996 20.8686 31.9133C20.8686 31.9133 20.0727 30.3663 20.6579 29.5706C20.6579 29.5706 21.6879 30.3221 21.641 30.9851C21.641 30.9851 22.4369 30.3884 22.2731 29.1728C22.2731 29.1728 23.2328 29.9905 25.0821 28.9739C25.0821 28.9739 23.0221 28.1341 23.1158 26.587ZM14.1036 14.2547C12.8864 14.3652 11.5989 14.2105 10.5924 13.879C10.3583 13.8126 10.171 13.7021 10.0306 13.5695C9.39854 12.9507 10.054 12.5529 10.8499 12.5529C11.6925 12.5529 12.2075 12.3098 12.863 11.8678C13.3545 11.5362 12.2075 12.3098 12.863 11.8678C13.3545 11.5362 13.7291 11.8678 14.127 12.133C14.7356 12.5308 18.5512 12.575 16.0231 13.7463C15.8592 13.8568 15.0867 14.2326 14.1036 14.2547Z" fill="currentColor" stroke="currentColor" strokeWidth="0.125536" strokeMiterlimit="10"/>
    <g>
      <path d="M7.13672 4.75666L10.6019 0.863525" stroke="currentColor" strokeWidth="1.17188" strokeMiterlimit="10" strokeLinecap="round"/>
      <path d="M10.6019 4.75666L7.13672 0.863525" stroke="currentColor" strokeWidth="1.17188" strokeMiterlimit="10" strokeLinecap="round"/>
    </g>
    <path className={styles.eye} d="M16.9961 4.88281C18.1826 4.88281 19.1445 3.92092 19.1445 2.73437C19.1445 1.54783 18.1826 0.585938 16.9961 0.585938C15.8095 0.585938 14.8477 1.54783 14.8477 2.73437C14.8477 3.92092 15.8095 4.88281 16.9961 4.88281Z" fill="currentColor" stroke="currentColor" strokeWidth="1.17188" strokeMiterlimit="10"/>
  </svg>
);

type Section = 'home' | 'projects' | 'about';

const sectionOf = (pathname: string): Section | null => {
  const path = stripLanguage(pathname).replace(/\/$/, '');
  if (/^\/projects?(\/|$)/.test(path)) return 'projects';
  if (path === '/about') return 'about';
  return path === '' || path === '/' ? 'home' : null;
};

const NAV: { section: Section; label: string; path?: string }[] = [
  { section: 'home', label: 'nav_home', path: '/' },
  { section: 'projects', label: 'nav_projects' },
  { section: 'about', label: 'nav_about' },
];

const THEME_KEY = 'mefaltaunpixel_theme';
type Theme = 'light' | 'dark';

const savedTheme = (): ThemeChoice => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'light' || saved === 'dark' ? saved : 'auto';
  } catch {
    return 'auto'; // Prerendering, or storage blocked
  }
};
const themeByDaylight = (): Theme => (daylightAt(guessCoords()).isNight ? 'dark' : 'light');

export const Header = () => {
  const { language, setLanguage, localize, t } = useLanguage();
  const { isOpen: isOverlayOpen, closeOverlay } = useSoulOverlay();
  const section = sectionOf(useLocation().pathname);

  const [isScrolled, setIsScrolled] = React.useState(false);
  const [theme, setTheme] = React.useState<Theme>('light');
  const [themeChoice, setThemeChoice] = React.useState(savedTheme);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const menuTrigger = React.useRef<HTMLButtonElement>(null);
  const [tooltips] = React.useState(() => new TooltipGroup());
  const { layer: tooltip, bind: bindTooltip } = useTooltipLayer(tooltips);

  // Automatic: dark between sunset and sunrise where the visitor is.
  React.useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const show = (next: Theme) => {
      setTheme(next);
      document.documentElement.setAttribute('data-theme', next);
    };
    const followDaylight = () => {
      const { isNight, nextChange } = daylightAt(guessCoords());
      show(isNight ? 'dark' : 'light');
      // Switch again at the next sunrise or sunset
      if (nextChange !== null) timer = setTimeout(followDaylight, Math.min(nextChange - Date.now() + 1000, 2 ** 31 - 1));
    };
    if (themeChoice === 'auto') followDaylight();
    else show(themeChoice);
    return () => clearTimeout(timer);
  }, [themeChoice]);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const chooseTheme = (choice: ThemeChoice) => {
    setThemeChoice(choice);
    try {
      if (choice === 'auto') localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, choice);
    } catch { /* Storage blocked: the choice lasts until the page reloads */ }
  };

  // Going back to the theme daylight gives hands control back to it
  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    chooseTheme(next === themeByDaylight() ? 'auto' : next);
  };

  // While the menu is open the page does not scroll. Escape, or growing to the desktop layout, closes it.
  React.useEffect(() => {
    if (!isMenuOpen) return;
    const close = () => setIsMenuOpen(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      close();
      menuTrigger.current?.focus();
    };
    const desktop = window.matchMedia('(min-width: 768px)');
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', close);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', close);
    };
  }, [isMenuOpen]);

  const es = language === 'es';
  const otherLanguage = es ? 'en' : 'es';
  const themeIcon = theme === 'light' ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />;
  const navLinks = (className?: string) => NAV.map((item) => (
    <li key={item.section}>
      <Link
        to={localize(item.path ?? `/${item.section}`)}
        className={className}
        aria-current={item.section === section ? 'page' : undefined}
        onClick={() => setIsMenuOpen(false)}
      >
        {t(item.label)}
      </Link>
    </li>
  ));
  const resume = (className?: string) => <li><a className={className} href="https://www.linkedin.com/in/alexsalmeron/" target="_blank" rel="noreferrer">{t('nav_resume')}</a></li>;

  const mailLabel = es ? 'Envíame un email' : 'Email me';
  const settingsLabel = es ? 'Idioma y tema' : 'Language and theme';
  const hideTooltipOnEscape = (e: React.KeyboardEvent) => { if (e.key === 'Escape') tooltips.hideAll(); };

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''} ${isMenuOpen ? styles.menuOpen : ''}`}>
        <div className={styles.inner}>
          <Link
            to={localize('/')}
            className={styles.logo}
            onClick={() => {
              setIsMenuOpen(false);
              if (isOverlayOpen) closeOverlay();
            }}
          >
            <LogoIcon />
            <span>Álex Salmerón</span>
          </Link>

          <div className={styles.desktop}>
            <HeaderTabs label={es ? 'Principal' : 'Main'} active={section}>
              {navLinks(tabs.tab)}
              {resume(tabs.tab)}
            </HeaderTabs>
          </div>

          <div className={styles.icons}>
            <EmailLink
              {...(bindTooltip('mail', mailLabel) as React.ComponentProps<'a'>)}
              className={`${styles.action} ${styles.wide}`}
              onKeyDown={hideTooltipOnEscape}
              aria-label={mailLabel}
            >
              <Mail size={18} aria-hidden="true" />
            </EmailLink>
            <SettingsMenu
              theme={themeChoice}
              onThemeChange={chooseTheme}
              onOpen={() => tooltips.hideAll(true)}
              trigger={{
                ...(bindTooltip('settings', settingsLabel) as React.ComponentProps<'button'>),
                className: `${styles.action} ${styles.wide}`,
                'aria-label': settingsLabel,
              }}
            />
            <div className={styles.tooltip}>{tooltip}</div>
          </div>

          <button
            ref={menuTrigger}
            type="button"
            className={`${styles.action} ${styles.trigger}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={es ? 'Menú' : 'Menu'}
          >
            {isMenuOpen ? (
              <X size={24} aria-hidden="true" />
            ) : (
              <span className={styles.dots} aria-hidden="true">
                <span /><span /><span /><span />
              </span>
            )}
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <div id="mobile-menu" className={styles.menu}>
          <nav aria-label={es ? 'Principal' : 'Main'}>
            <ul role="list">
              {navLinks()}
              {resume()}
              <li>
                <EmailLink onClick={() => setIsMenuOpen(false)}>{es ? 'Contacto' : 'Contact'}</EmailLink>
              </li>
            </ul>
          </nav>

          <ul className={styles.secondary} role="list">
            {SOCIAL.map(({ label, href }) => (
              <li key={label}><a href={href} target="_blank" rel="noreferrer">{label}</a></li>
            ))}
          </ul>

          <ul className={styles.secondary} role="list">
            <li>
              <button type="button" lang={otherLanguage} onClick={() => setLanguage(otherLanguage)}>
                {es ? 'View in English' : 'Ver en español'}
              </button>
            </li>
            <li>
              <button type="button" onClick={toggleTheme}>
                {theme === 'light' ? t('theme_dark') : t('theme_light')}
                {themeIcon}
              </button>
            </li>
          </ul>
        </div>
      )}
    </>
  );
};
