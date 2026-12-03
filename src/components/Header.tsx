import { PhoneCall } from 'lucide-react';
import type { UITranslations } from '../data/translations';

interface HeaderProps {
  t: UITranslations;
  onOpenEmergencyModal: () => void;
}

export function Header({ t, onOpenEmergencyModal }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 md:gap-8 lg:px-8">
        <a
          href="#analyzer"
          className="min-w-0 truncate font-display text-base font-bold tracking-tight text-slate-900 sm:text-lg sm:shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        >
          {t.brandName}
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="#analyzer"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
          >
            {t.nav.analyzer}
          </a>
          <a
            href="#common-scams"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
          >
            {t.nav.scamGuide}
          </a>
          <a
            href="#privacy"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
          >
            {t.nav.privacy}
          </a>
          <a
            href="#android-roadmap"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
          >
            {t.nav.androidPlan}
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenEmergencyModal}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-slate-800 active:scale-[0.99] transition-all cursor-pointer sm:gap-2 sm:px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <PhoneCall className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="font-mono tabular-nums">{t.nav.helplineCta}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
