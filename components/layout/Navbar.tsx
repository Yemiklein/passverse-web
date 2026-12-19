'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, ChevronDown, Smartphone, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DOWNLOAD_PAGE_URL } from '@/lib/constants';
import { getFeatureEntry } from '@/lib/catalogue';
import WhatsAppCTA from './WhatsAppCTA';

type NavItem =
  | { type: 'link'; label: string; href: string; homepageOnly?: boolean }
  | { type: 'dropdown'; label: string; href?: string; wide?: boolean; alignRight?: boolean; items: { label: string; href: string; desc: string }[] };

/* Features mega-menu: priority features first. Each entry links to its
 * dedicated page once shipped (catalogue `href`), and until then to its
 * section on /features — never to an unimplemented page. */
const FEATURE_MENU_SHORT: { key: string; label: string; desc: string }[] = [
  { key: 'past-question-practice', label: 'Past-question Practice', desc: 'Choose your exam, subject and year' },
  { key: 'offline-learning', label: 'Offline Learning', desc: 'Practise with data off, after one online load' },
  { key: 'mistake-notebook', label: 'Mistake Notebook', desc: 'Your wrong answers, brought back on a schedule' },
  { key: 'daily-question-goal', label: 'Daily Question Goal', desc: '10–40 questions a day, reset at midnight' },
  { key: 'ai-pal', label: 'AI Pal', desc: 'A study tutor in your exam and subject' },
  { key: 'mock-exams', label: 'CBT Mock Exams', desc: 'Rehearse under time, with no help during the test' },
  { key: 'study-planner', label: 'Study Planner', desc: 'Your week, planned around your exam date' },
  { key: 'personalised-revision', label: 'Adaptive Learning', desc: 'Focused practice on your weaker areas' },
  { key: 'progress-analytics', label: 'Progress Analytics', desc: 'Subject averages and study trends' },
  { key: 'study-groups', label: 'Study Groups', desc: 'Study together with an invite code' },
  { key: 'jamb-novel', label: 'JAMB Novel', desc: 'Explore past and upcoming reading texts' },
];

const featureMenuItems = [
  { label: 'All features', href: '/features', desc: 'Every PassVerse capability, explained' },
  ...FEATURE_MENU_SHORT.flatMap(({ key, label, desc }) => {
    const entry = getFeatureEntry(key);
    if (!entry) return [];
    return [{ label, href: entry.href ?? `/features#${entry.group}`, desc }];
  }),
];

const navItems: NavItem[] = [
  { type: 'link', label: 'Home', href: '/' },
  {
    type: 'dropdown',
    label: 'Features',
    href: '/features',
    wide: true,
    items: featureMenuItems,
  },
  { type: 'link', label: 'How It Works', href: '/how-it-works', homepageOnly: true },
  {
    type: 'dropdown',
    label: 'Exam Tools',
    items: [
      { label: 'Practice',        href: '/practice',        desc: 'JAMB & WAEC CBT simulation'  },
      { label: 'Past Questions',  href: '/past-questions',  desc: 'Browse by exam, subject and year'       },
      { label: 'Score Predictor', href: '/score-predictor', desc: 'Explore practice-based estimates'    },
      { label: 'Cut-Off Marks',   href: '/cut-off',         desc: '200+ universities database'   },
      { label: 'Countdown',       href: '/countdown',       desc: 'Days to your exam'            },
    ],
  },
  {
    type: 'dropdown',
    label: 'Resources',
    href: '/resources',
    alignRight: true,
    items: [
      { label: 'Free resources', href: '/resources', desc: 'Study guides and exam tools' },
      { label: 'JAMB novel library', href: '/resources/jamb-novels', desc: 'Prescribed reading texts' },
      { label: 'Education partners', href: '/partners', desc: 'Schools, educators and ambassadors' },
      { label: 'How it works', href: '/how-it-works', desc: 'Your learning journey' },
      { label: 'About',          href: '/about',          desc: 'Our story and mission' },
      { label: 'Past Questions', href: '/past-questions', desc: 'Browse by exam, subject and year' },
    ],
  },
  { type: 'link', label: 'Education Partners', href: '/partners', homepageOnly: true },
  { type: 'link', label: 'Blog',    href: '/blog'    },
  { type: 'link', label: 'Pricing', href: '/pricing' },
];

function DropdownMenu({
  label,
  href,
  wide = false,
  items,
  alignRight = false,
}: {
  label: string;
  href?: string;
  wide?: boolean;
  items: { label: string; href: string; desc: string }[];
  alignRight?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && open) {
        (buttonRef.current ?? linkRef.current)?.focus();
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      {href ? (
        <Link
          ref={linkRef}
          href={href}
          aria-haspopup="menu"
          aria-expanded={open}
          onFocus={() => setOpen(true)}
          className={cn(
            'flex min-h-11 items-center gap-1.5 rounded-full px-2 text-[15px] font-medium whitespace-nowrap transition-colors duration-200',
            'text-white/90 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-electric)]',
            open && 'text-white',
          )}
        >
          {label}
          <ChevronDown
            size={14}
            aria-hidden="true"
            className={cn('transition-transform duration-200', open && 'rotate-180')}
          />
        </Link>
      ) : (
        <button
          ref={buttonRef}
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            'flex min-h-11 items-center gap-1.5 rounded-full px-2 text-[15px] font-medium whitespace-nowrap transition-colors duration-200',
            'text-white/90 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-electric)]',
            open && 'text-white',
          )}
        >
          {label}
          <ChevronDown
            size={14}
            aria-hidden="true"
            className={cn('transition-transform duration-200', open && 'rotate-180')}
          />
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label={label}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : 6, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.18, ease: 'easeOut' }}
            className={cn(
              'absolute top-full z-50 mt-1 overflow-hidden rounded-2xl border border-[var(--color-border)]',
              wide ? 'w-[34rem] max-w-[calc(100vw-2rem)]' : 'w-64',
              'bg-white p-1.5 shadow-[var(--shadow-elevated-3)]',
              alignRight ? 'right-0' : 'left-0',
            )}
          >
            <div className={wide ? 'grid grid-cols-2 gap-0.5' : undefined}>
            {items.map((item) => (
              <Link
                key={item.href}
                role="menuitem"
                href={item.href}
                onClick={() => setOpen(false)}
                className="group flex items-start justify-between gap-3 rounded-xl px-3.5 py-3 transition-colors duration-150 hover:bg-[var(--color-pv-lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-pv-electric)]"
              >
                <span>
                  <span className="block text-sm font-semibold text-[var(--color-pv-ink)] group-hover:text-[var(--color-pv-primary)]">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-[var(--color-gray-600)]">
                    {item.desc}
                  </span>
                </span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-[var(--color-pv-electric)] opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                />
              </Link>
            ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';
  const reduceMotion = useReducedMotion();
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  function isActive(href: string) {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href.replace('/#features', ''));
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1280px)');
    const closeMenu = () => { if (desktop.matches) setMobileOpen(false); };
    desktop.addEventListener('change', closeMenu);
    return () => desktop.removeEventListener('change', closeMenu);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        mobileButtonRef.current?.focus();
      }
      if (e.key === 'Tab') {
        const opener = mobileButtonRef.current;
        const links = mobileMenuRef.current?.querySelectorAll<HTMLAnchorElement>('a[href]');
        const last = links?.[links.length - 1];
        if (opener && last && e.shiftKey && document.activeElement === opener) {
          e.preventDefault();
          last.focus();
        } else if (opener && last && !e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          opener.focus();
        }
      }
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 w-full transition-all duration-300',
          mobileOpen ? 'z-[60]' : 'z-50',
          isHome && !scrolled && !mobileOpen
            ? 'bg-transparent'
            : 'bg-[var(--color-pv-deep)]/95 backdrop-blur-md ring-1 ring-inset ring-white/10',
          scrolled && 'shadow-[0_2px_10px_rgba(4,10,42,0.22)]',
        )}
      >
        <nav
          aria-label="Primary"
          className={cn('mx-auto flex h-[72px] w-full items-center justify-between gap-2 px-3 sm:gap-3 sm:px-5 lg:px-8', isHome ? 'max-w-[1328px] lg:px-9' : 'max-w-7xl')}
        >
          {/* ── Logo ── */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            onClick={closeMobile}
            aria-label="PassVerse home"
            aria-current={isHome ? 'page' : undefined}
          >
            <span aria-hidden="true" className="grid size-9 sm:size-10 place-items-center rounded-[11px] bg-gradient-to-br from-[#1766ff] to-[#062dc4] text-xl font-extrabold tracking-tight text-white shadow-md">PV</span>
            <span className="text-[23px] sm:text-[27px] font-extrabold tracking-tight text-white">PassVerse</span>
          </Link>

          {/* ── Desktop Links ── */}
          <div className="hidden items-center gap-1 xl:flex">
            {navItems.filter((item) => item.label !== 'Home').map((item) => {
              if (item.type === 'dropdown') {
                return (
                  <DropdownMenu
                    key={item.label}
                    label={item.label === 'Resources' ? 'Free Resources' : item.label}
                    href={item.href}
                    wide={item.wide}
                    items={item.items}
                    alignRight={item.alignRight}
                  />
                );
              }
              const active = isActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative flex min-h-11 items-center rounded-full px-2 text-[15px] font-medium whitespace-nowrap transition-colors duration-200',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-electric)]',
                    active ? 'text-white' : 'text-white/90 hover:text-white',
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute right-3 -bottom-0.5 left-3 h-0.5 rounded-full bg-[var(--color-pv-electric)] transition-opacity duration-200',
                      active ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                </Link>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2">
          {/* ── Desktop CTA ── */}
          <Link
            href={DOWNLOAD_PAGE_URL}
            className={cn(
              'hidden shrink-0 items-center gap-2 px-5 py-2.5 text-sm font-semibold transition-colors duration-200',
              'rounded-[var(--radius-product-cta)] bg-white text-[var(--color-pv-stage-navy)] hover:bg-[var(--color-pv-lavender)]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-pv-deep)] xl:inline-flex',
            )}
          >
            Download app
          </Link>

          <div className={mobileOpen ? "hidden" : "block"}><WhatsAppCTA /></div>
          {/* ── Mobile Hamburger ── */}
          <button
            ref={mobileButtonRef}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-electric)] xl:hidden"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile Menu Overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            ref={mobileMenuRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0, y: reduceMotion ? 0 : -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
            transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-[55] flex flex-col bg-[var(--color-pv-deep)] pt-[72px] xl:hidden"
          >
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 pt-6 pb-4">
              {navItems.filter((item) => !(item.type === 'link' && item.homepageOnly)).map((item, i) => {
                if (item.type === 'dropdown') {
                  return (
                    <div key={item.label} className="mb-5">
                      <p className="px-1 pb-1 text-[11px] font-bold tracking-[0.18em] text-white/40 uppercase">
                        {item.label}
                      </p>
                      {item.items.map((sub, j) => (
                        <motion.div
                          key={sub.href}
                          initial={{ opacity: 0, x: reduceMotion ? 0 : -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: reduceMotion ? 0 : 0.25, delay: reduceMotion ? 0 : 0.04 * (i + j) }}
                        >
                          <Link
                            href={sub.href}
                            onClick={closeMobile}
                            className="flex items-center justify-between gap-3 rounded-xl px-3 py-3.5 transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-electric)]"
                          >
                            <span>
                              <span className="block text-base font-semibold text-white">{sub.label}</span>
                              <span className="mt-0.5 block text-xs text-white/50">{sub.desc}</span>
                            </span>
                            <ArrowRight size={16} aria-hidden="true" className="shrink-0 text-white/35" />
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  );
                }
                const active = isActive(item.href);
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: reduceMotion ? 0 : -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.25, delay: reduceMotion ? 0 : 0.04 * i }}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={closeMobile}
                      className={cn(
                        'block rounded-xl px-3 py-3.5 text-lg font-semibold transition-colors',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-electric)]',
                        active ? 'text-[var(--color-pv-electric)]' : 'text-white hover:bg-white/5',
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="border-t border-white/10 px-5 py-5">
              <Link
                href={DOWNLOAD_PAGE_URL}
                onClick={closeMobile}
                className={cn(
                  'flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--color-pv-electric)] px-6 text-base font-semibold text-white',
                  'shadow-[var(--shadow-glow)] transition-colors hover:bg-[var(--color-pv-primary)]',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white',
                )}
              >
                <Smartphone size={18} aria-hidden="true" />
                Download for Android
              </Link>
              <p className="pt-3 text-center text-xs text-white/45">
                Free direct download with install guide — no store account needed.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
