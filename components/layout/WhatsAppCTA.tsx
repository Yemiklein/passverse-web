'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, Smartphone, X } from 'lucide-react';
import styles from './WhatsAppCTA.module.css';

const DISMISSED_KEY = 'wa_cta_dismissed';

/** The PassVerse student community WhatsApp group (existing, must remain available). */
const COMMUNITY_URL = 'https://chat.whatsapp.com/CUAh29GLrOXHvUnp2vgc85';

/** The official PassVerse WhatsApp Channel (verified updates and announcements). */
const CHANNEL_URL = 'https://whatsapp.com/channel/0029Vb9qX5z2f3ERNStF7R2U';

// WhatsApp brand glyph from Simple Icons: https://github.com/simple-icons/simple-icons/blob/develop/icons/whatsapp.svg
function WhatsAppMark({ size = 24, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

type Option = { key: 'community' | 'channel'; label: string; description: string; href: string; icon: React.ElementType };

const OPTIONS: Option[] = [
  {
    key: 'community',
    label: 'Join our student community',
    description: 'Discuss exam preparation, connect with fellow students, get app assistance and share feedback.',
    href: COMMUNITY_URL,
    icon: WhatsAppMark,
  },
  {
    key: 'channel',
    label: 'Follow our official channel',
    description: 'Receive verified exam updates, study tips, educational resources and official PassVerse announcements.',
    href: CHANNEL_URL,
    icon: Smartphone,
  },
];

export default function WhatsAppCTA() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        if (sessionStorage.getItem(DISMISSED_KEY)) { setDismissed(true); return; }
      } catch { /* storage can be unavailable */ }
      setVisible(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Stay in the lower-right corner, lifting only when a visible action
  // or form control would otherwise sit underneath the floating button.
  useEffect(() => {
    if (!visible || dismissed) return;
    const dock = dockRef.current;
    const trigger = triggerRef.current;
    if (!dock || !trigger) return;
    let frame = 0;
    let lift = 0;
    const controlSelector = [
      'main a[href="/download"]', 'main a[href="/apk/PassVerse.apk"]',
      'main a[href^="#"]', 'main a[class*="min-h-"]', 'main a[aria-label]',
      'main button', 'main input:not([type="hidden"])', 'main select',
      'main textarea', 'main summary', 'footer a[href]',
    ].join(',');

    function update() {
      const bounds = trigger!.getBoundingClientRect();
      const viewport = window.visualViewport;
      const viewportTop = viewport?.offsetTop ?? 0;
      const viewportBottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
      const headerBottom = document.querySelector('header')?.getBoundingClientRect().bottom ?? 72;
      const topLimit = Math.max(headerBottom, viewportTop) + 8;
      const baseTop = bounds.top + lift;
      const height = bounds.height;
      const right = bounds.right;
      const keepDownloadClear = window.innerWidth < 768 && !!document.querySelector('[aria-label="Download PassVerse app"]');
      const bottomLimit = Math.min(baseTop, viewportBottom - height - 12) - (keepDownloadClear ? 72 : 0);
      const controls = [...document.querySelectorAll<HTMLElement>(controlSelector)]
        .map(element => element.getBoundingClientRect())
        .filter(rect => rect.width > 0 && rect.height > 0 && rect.bottom > topLimit && rect.top < viewportBottom)
        .sort((a, b) => b.top - a.top);

      function findPosition(width: number) {
        let top = bottomLimit;
        for (const rect of controls) {
          if (rect.left < right + 6 && rect.right > right - width - 6 &&
              rect.top < top + height + 6 && rect.bottom > top - 6) {
            top = rect.top - height - 8;
          }
        }
        return top;
      }

      const desktop = window.innerWidth >= 768;
      // Include the adjacent dismissal button and spacing in the collision check.
      let top = findPosition(desktop ? 272 : 88);
      const compact = desktop && top < topLimit;
      if (compact) top = findPosition(88);
      top = Math.max(topLimit, top);
      lift = Math.max(0, Math.round(baseTop - top));
      dock!.style.setProperty('--wa-lift', `${lift}px`);
      dock!.dataset.compact = String(compact);

      const above = top - topLimit - 12;
      const below = viewportBottom - top - height - 24;
      const menuBelow = above < 300 && below > above;
      dock!.dataset.menuBelow = String(menuBelow);
      dock!.style.setProperty('--wa-menu-height', `${Math.max(0, Math.floor(menuBelow ? below : above))}px`);
    }

    function schedule() {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => { frame = 0; update(); });
    }

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.visualViewport?.addEventListener('resize', schedule);
    window.visualViewport?.addEventListener('scroll', schedule);
    const resizeObserver = new ResizeObserver(schedule);
    const main = document.querySelector('main');
    if (main) resizeObserver.observe(main);
    const mutationObserver = new MutationObserver(schedule);
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.visualViewport?.removeEventListener('resize', schedule);
      window.visualViewport?.removeEventListener('scroll', schedule);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [visible, dismissed]);

  useEffect(() => {
    if (!menuOpen) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') { setMenuOpen(false); triggerRef.current?.focus(); }
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    function handleClick(e: PointerEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)
        && triggerRef.current && !triggerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('pointerdown', handleClick);
    return () => document.removeEventListener('pointerdown', handleClick);
  }, [menuOpen]);

  const openExternal = useCallback((href: string) => {
    setMenuOpen(false);
    window.open(href, '_blank', 'noopener');
    triggerRef.current?.focus();
  }, []);

  function dismiss() {
    try { sessionStorage.setItem(DISMISSED_KEY, '1'); } catch { /* dismissal still works for this visit */ }
    setMenuOpen(false);
    setDismissed(true);
  }

  const springTransition = prefersReduced
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 300, damping: 24 };

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && !dismissed && (
        <motion.div
          ref={dockRef}
          key="wa-cta"
          initial={false}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            prefersReduced
              ? { opacity: 0 }
              : { opacity: 0, y: 20, scale: 0.8, transition: { duration: 0.2 } }
          }
          transition={springTransition}
          className={styles.dock}
        >
          <div className={styles.controls}>
            <button
              type="button"
              aria-label="Dismiss WhatsApp CTA"
              title="Hide WhatsApp for this session"
              onClick={dismiss}
              className={styles.dismiss}
            >
              <X size={14} aria-hidden="true" />
            </button>
            <motion.button
              ref={triggerRef}
              type="button"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-label="Connect with PassVerse on WhatsApp"
              onClick={() => setMenuOpen((open) => !open)}
              initial={false}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={springTransition}
              title="Connect on WhatsApp"
              className={styles.trigger}
            >
              <WhatsAppMark />
              <span className={styles.label}>Connect on WhatsApp</span>
              <ChevronDown size={16} aria-hidden="true" className={styles.chevron} />
            </motion.button>

            <AnimatePresence mode="wait">
              {menuOpen && (
                <motion.div
                  ref={menuRef}
                  key="wa-menu"
                  initial={{ opacity: 0, y: prefersReduced ? 0 : -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: prefersReduced ? 0 : -6, scale: 0.98 }}
                  transition={{ duration: prefersReduced ? 0 : 0.18, ease: 'easeOut' }}
                  role="menu"
                  aria-label="Connect with PassVerse"
                  className={`${styles.menu} rounded-2xl border border-[var(--color-border)] bg-white shadow-[var(--shadow-elevated-3)] p-1.5`}
                >
                  <h3
                    id="wa-menu-title"
                    className="px-4 py-2 text-xs font-bold tracking-wider uppercase text-[var(--color-pv-primary)]"
                  >
                    Connect with PassVerse
                  </h3>
                  <div className="divide-y divide-[var(--color-border)]">
                    {OPTIONS.map((option) => {
                      const Icon = option.icon;
                      return (
                        <button
                          key={option.key}
                          type="button"
                          role="menuitem"
                          aria-label={option.label}
                          onClick={() => openExternal(option.href)}
                          className="flex w-full items-start justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition-colors duration-150 hover:bg-[#25D366]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#25D366]"
                        >
                          <div className="flex items-center gap-3">
                            <span className="flex shrink-0 items-center justify-center rounded-lg bg-[#25D366]/10 text-[#25D366]">
                              <Icon size={17} aria-hidden="true" />
                            </span>
                            <div>
                              <span className="block font-semibold text-[var(--color-pv-ink)]">{option.label}</span>
                              <span className="mt-0.5 block text-xs text-[var(--color-gray-600)] leading-relaxed">
                                {option.description}
                              </span>
                            </div>
                          </div>
                          <ArrowRight size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-[#25D366]" />
                        </button>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    role="menuitem"
                    aria-label="Hide WhatsApp for this session"
                    onClick={dismiss}
                    className="mt-1 flex min-h-11 w-full items-center justify-center rounded-xl border-t border-[var(--color-border)] px-3 text-xs font-semibold text-slate-600 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#087e40]"
                  >
                    Hide for this session
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
