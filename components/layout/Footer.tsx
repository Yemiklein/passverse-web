import Link from 'next/link';
import { X, Camera, Globe, Smartphone } from 'lucide-react';
import {
  APP_INSTALL_URL,
  SUPPORT_WHATSAPP_URL,
} from '@/lib/constants';

const companyLinks = [
  { label: 'About',         href: '/about' },
  { label: 'Blog',          href: '/blog' },
  { label: 'Pricing',       href: '/pricing' },
  { label: 'Contact',       href: '/contact' },
  { label: 'Education Partners', href: '/partners' },
  { label: 'Free Resources', href: '/resources' },
  { label: 'JAMB Novels', href: '/resources/jamb-novels' },
];

const pastQuestionsLinks = [
  { label: 'JAMB Mathematics',  href: '/past-questions/jamb/mathematics' },
  { label: 'JAMB English',      href: '/past-questions/jamb/english' },
  { label: 'WAEC Biology',      href: '/past-questions/waec/biology' },
  { label: 'WAEC Mathematics',  href: '/past-questions/waec/mathematics' },
  { label: 'JAMB Economics',    href: '/past-questions/jamb/economics' },
];

const featuresLinks = [
  { label: 'All features',      href: '/features' },
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Exam coverage',     href: '/features#exam-coverage' },
  { label: 'Offline Learning',  href: '/features/offline-learning' },
  { label: 'Mistake Notebook',  href: '/features/mistake-notebook' },
  { label: 'AI Pal',            href: '/features/ai-pal' },
];

const legalLinks = [
  { label: 'Privacy Policy',   href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
];

const socialLinks = [
  { label: 'Twitter / X', href: 'https://twitter.com/passverse',          Icon: X },
  { label: 'Instagram',   href: 'https://instagram.com/passverse',        Icon: Camera },
  { label: 'LinkedIn',    href: 'https://linkedin.com/company/passverse', Icon: Globe },
];

export function Footer() {
  return (
    <footer className="bg-[var(--color-pv-stage-navy)] text-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-16">

        {/* ── Five-column grid ── */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-9 mb-12 sm:gap-10 lg:grid-cols-6">

          {/* Col 1 — Brand (spans 2 on md) */}
          <div className="col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="grid size-10 place-items-center rounded-[11px] bg-gradient-to-br from-[#1766ff] to-[#062dc4] text-xl font-extrabold tracking-tight text-white">PV</span>
              <div><p className="text-2xl font-extrabold tracking-tight text-white">PassVerse</p>
              <p className="text-xs font-medium tracking-widest uppercase text-white/70 mt-0.5">
                Ìmọ́dòye
              </p></div>
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-xs">
              Prepare for JAMB, WAEC, GCE and Post-UTME with past-question practice, AI Pal and offline study tools.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 mt-1">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[var(--color-primary)] flex items-center justify-center transition-colors duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>

            {/* Download badge — direct APK, not yet on Google Play */}
            <Link
              href={APP_INSTALL_URL}
              className="inline-flex items-center gap-3 mt-1 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl px-4 py-3 transition-colors duration-200 w-fit"
            >
              <Smartphone size={20} className="text-white/80" />
              <div className="leading-none">
                <p className="text-[10px] text-white/60 tracking-wide uppercase">Download</p>
                <p className="text-sm font-semibold text-white">Free for Android</p>
              </div>
            </Link>
          </div>

          {/* Col 2 — Company */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-white/70 mb-5">
              Company
            </h3>
            <ul className="flex flex-col gap-3">
              {companyLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-white/70 hover:text-white transition-colors duration-150">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Past Questions */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-white/70 mb-5">
              Past Questions
            </h3>
            <ul className="flex flex-col gap-3">
              {pastQuestionsLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-white/70 hover:text-white transition-colors duration-150">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Features */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-white/70 mb-5">
              Features
            </h3>
            <ul className="flex flex-col gap-3">
              {featuresLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-white/70 hover:text-white transition-colors duration-150">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5 — Support & Legal */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-white/70 mb-5">
              Support &amp; Legal
            </h3>
            <ul className="flex flex-col gap-3 mb-5">
              {legalLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-white/70 hover:text-white transition-colors duration-150">
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={SUPPORT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-white transition-colors duration-150"
                >
                  WhatsApp Support
                </a>
              </li>
            </ul>
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-white/70 mb-2">
                Email Support
              </p>
              <a
                href="mailto:support@passverse.com.ng"
                className="text-sm [overflow-wrap:anywhere] text-[var(--color-primary-light)] hover:text-white transition-colors duration-150"
              >
                support@passverse.com.ng
              </a>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/70 text-center sm:text-left">
            &copy; {new Date().getFullYear()} PassVerse (Ìmọ́dòye). All rights reserved.
          </p>
          <p className="text-xs text-white/70">
            Made with ❤️ in Nigeria 🇳🇬
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
