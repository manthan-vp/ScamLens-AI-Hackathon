import { useEffect } from 'react';
import { PhoneCall, X } from 'lucide-react';
import type { UITranslations } from '../data/translations';

interface EmergencyModalProps {
  t: UITranslations;
  isOpen: boolean;
  onClose: () => void;
}

export function EmergencyModal({ t, isOpen, onClose }: EmergencyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-4 shadow-xl sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 sm:gap-4">
          <div className="min-w-0">
            <h2 id="emergency-modal-title" className="text-lg font-bold text-slate-900 sm:text-xl">
              {t.emergencyModal.title}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {t.emergencyModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.emergencyModal.closeLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer shrink-0 sm:h-9 sm:w-9"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {/* National Helpline 1930 Highlight */}
          <div className="flex flex-col gap-4 rounded-lg border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-red-800">{t.emergencyModal.helplineTitle}</p>
              <p className="mt-0.5 font-mono text-2xl font-bold tabular-nums text-red-900">
                {t.emergencyModal.helplineNumber}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-red-900/80">
                {t.emergencyModal.helplineDesc}
              </p>
            </div>
            <a
              href="tel:1930"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-red-800 transition-colors sm:min-h-[42px] sm:w-auto"
            >
              <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-mono tabular-nums">1930</span>
            </a>
          </div>

          {/* Official Reporting Portals */}
          <div className="divide-y divide-slate-100 border-y border-slate-100 text-sm">
            <div className="py-3">
              <p className="font-semibold text-slate-900">{t.emergencyModal.portalTitle}</p>
              <p className="mt-0.5 font-mono text-xs text-blue-700">cybercrime.gov.in</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {t.emergencyModal.portalDesc}
              </p>
            </div>
            <div className="py-3">
              <p className="font-semibold text-slate-900">{t.emergencyModal.chakshuTitle}</p>
              <p className="mt-0.5 font-mono text-xs text-blue-700">sancharsaathi.gov.in</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {t.emergencyModal.chakshuDesc}
              </p>
            </div>
          </div>

          {/* Immediate Checklist */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-slate-900">{t.emergencyModal.checklistHeading}</h3>
            <ol className="space-y-2">
              {t.emergencyModal.checklist.map((item, idx) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="font-mono text-xs font-semibold tabular-nums text-red-700 pt-0.5 shrink-0">
                    0{idx + 1}.
                  </span>
                  <span className="min-w-0 leading-relaxed">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] w-full rounded-lg bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer sm:min-h-[40px] sm:w-auto sm:whitespace-nowrap sm:shrink-0"
          >
            {t.emergencyModal.closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
