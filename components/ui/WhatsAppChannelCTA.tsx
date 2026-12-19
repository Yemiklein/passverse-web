import Link from 'next/link';
import { Smartphone } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * WhatsAppChannelCTA — reusable channel promotion for blog articles and
 * examination information pages.
 *
 * Links to the official PassVerse WhatsApp Channel:
 * https://whatsapp.com/channel/0029Vb9qX5z2f3ERNStF7R2U
 *
 * Designed to be dropped into a shared blog/article layout once one exists;
 * it does not modify any existing article individually.
 */
export function WhatsAppChannelCTA({ className }: { className?: string }) {
  return (
    <section
      aria-label="Follow PassVerse on WhatsApp Channel"
      className={cn(
        'rounded-3xl border border-[var(--color-border)] bg-[#25D366]/10 px-6 py-10 md:px-10 md:py-12',
        className,
      )}
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="lg:max-w-2xl">
          <h2 className="pv-h2 font-extrabold text-balance text-[var(--color-pv-deep)]">
            Never miss an important examination update.
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-[var(--color-gray-600)]">
            Follow the official PassVerse WhatsApp Channel for verified examination news, study tips and
            free learning resources.
          </p>
        </div>
        <Link
          href="https://whatsapp.com/channel/0029Vb9qX5z2f3ERNStF7R2U"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow PassVerse on WhatsApp Channel"
          className={cn(
            'inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-colors duration-200 hover:bg-[#1EBE57]',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2',
          )}
        >
          <Smartphone size={17} aria-hidden="true" />
          Follow PassVerse on WhatsApp
        </Link>
      </div>
    </section>
  );
}

export default WhatsAppChannelCTA;
