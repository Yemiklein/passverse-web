'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageCircle, Smartphone } from 'lucide-react';

const DISMISSED_KEY = 'wa_cta_dismissed';

/** The PassVerse student community WhatsApp group (existing, must remain available). */
const COMMUNITY_URL = 'https://chat.whatsapp.com/CUAh29GLrOXHvUnp2vgc85';

/** The official PassVerse WhatsApp Channel (verified updates and announcements). */
const CHANNEL_URL = 'https://whatsapp.com/channel/0029Vb9qX5z2f3ERNStF7R2U';

type Option = { key: 'community' | 'channel'; label: string; description: string; href: string; icon: React.ElementType };

const OPTIONS: Option[] = [
  {
    key: 'community',
    label: 'Join our student community',
    description: 'Discuss exam preparation, connect with fellow students, get app assistance and share feedback.',
    href: COMMUNITY_URL,
    icon: MessageCircle,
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
  const [showDismiss, setShowDismiss] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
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

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => setShowDismiss(true), 10000);
    return () => clearTimeout(timer);
  }, [visible]);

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
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)
        && triggerRef.current && !triggerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [menuOpen]);

  const openExternal = useCallback((href: string) => {
    setMenuOpen(false);
    window.open(href, '_blank', 'noopener');
  }, []);

  function dismiss() {
    try { sessionStorage.setItem(DISMISSED_KEY, '1'); } catch { /* dismissal still works for this visit */ }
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
          key="wa-cta"
          initial={false}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            prefersReduced
              ? { opacity: 0 }
              : { opacity: 0, y: 20, scale: 0.8, transition: { duration: 0.2 } }
          }
          transition={springTransition}
          className="relative shrink-0"
        >
          <div className="relative">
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
              className="flex size-12 items-center justify-center rounded-full bg-[#087e40] text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#066c36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MessageCircle size={22} aria-hidden="true"  />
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
                  className="absolute top-full mt-3 -right-9 sm:right-0 z-50 w-[min(260px,calc(100vw-32px))] max-h-[calc(100dvh-90px)] overflow-y-auto rounded-2xl border border-[var(--color-border)] bg-white shadow-[var(--shadow-elevated-3)] p-1.5"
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
                </motion.div>
              )}
            </AnimatePresence>

            {/* Dismiss × — appears 10 s after CTA becomes visible */}
            <AnimatePresence>
              {showDismiss && (
                <motion.button
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{ duration: 0.15 }}
                  onClick={dismiss}
                  aria-label="Dismiss WhatsApp CTA"
                  className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-gray-500 text-[11px] leading-none text-white transition-colors hover:bg-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  ×
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
