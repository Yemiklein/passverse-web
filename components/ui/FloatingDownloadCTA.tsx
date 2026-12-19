'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Smartphone } from 'lucide-react';
import { DOWNLOAD_PAGE_URL } from '@/lib/constants';

const STORAGE_KEY = 'pv_floating_cta_dismissed';

export function FloatingDownloadCTA() {
  const [visible,   setVisible]   = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [pastHero,  setPastHero]  = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) {
      setTimeout(() => setDismissed(true), 0);
      return;
    }
    const timer = setTimeout(() => {
      setVisible(true);
      setPastHero(window.scrollY > window.innerHeight * 0.85);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.85);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function dismiss() {
    setVisible(false);
    setDismissed(true);
    sessionStorage.setItem(STORAGE_KEY, '1');
  }

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && pastHero && (
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 80 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-3 z-50 md:hidden"
        >
          <div className="flex items-center gap-2 bg-[var(--color-primary)] text-white rounded-full shadow-[var(--shadow-glow)] px-4 py-2.5">
            <a
              href={DOWNLOAD_PAGE_URL}
              className="flex items-center gap-2 rounded-full text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Download PassVerse app"
            >
              <Smartphone size={15} aria-hidden="true" />
              Download App
            </a>
            <button
              onClick={dismiss}
              aria-label="Dismiss download prompt"
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
