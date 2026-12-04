import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Languages,
  PhoneCall,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import type { UITranslations } from '../data/translations';
import type { AnalysisResult, LanguageCode, RiskLevel } from '../types/scam';

interface VerdictPanelProps {
  t: UITranslations;
  currentLanguage: LanguageCode;
  status: 'idle' | 'loading' | 'success' | 'error';
  result: AnalysisResult | null;
  errorMessage: string | null;
  isSessionError?: boolean;
  onRetry: () => void;
  onReset: () => void;
  onRetranslate: () => void;
  onOpenEmergencyModal: () => void;
}

const RISK_STYLES: Record<
  RiskLevel,
  {
    surface: string;
    border: string;
    headingText: string;
    bodyText: string;
    Icon: typeof ShieldAlert;
  }
> = {
  HIGH: {
    surface: 'bg-red-50',
    border: 'border-red-200',
    headingText: 'text-red-800',
    bodyText: 'text-red-900/90',
    Icon: ShieldAlert,
  },
  MEDIUM: {
    surface: 'bg-amber-50',
    border: 'border-amber-200',
    headingText: 'text-amber-800',
    bodyText: 'text-amber-900/90',
    Icon: AlertTriangle,
  },
  LOW: {
    surface: 'bg-emerald-50',
    border: 'border-emerald-200',
    headingText: 'text-emerald-800',
    bodyText: 'text-emerald-900/90',
    Icon: CheckCircle2,
  },
};

export function VerdictPanel({
  t,
  currentLanguage,
  status,
  result,
  errorMessage,
  isSessionError = false,
  onRetry,
  onReset,
  onRetranslate,
  onOpenEmergencyModal,
}: VerdictPanelProps) {
  if (status === 'loading') {
    return (
      <div
        aria-live="polite"
        aria-busy="true"
        className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-6"
      >
        <div className="space-y-6">
          <div>
            <h2 className="text-base font-semibold text-slate-900">{t.verdict.loadingTitle}</h2>
            <p className="mt-1 text-sm text-slate-500">{t.verdict.loadingSubtitle}</p>
          </div>

          <div className="space-y-4">
            <div className="h-20 w-full animate-pulse rounded-lg bg-slate-100" />
            <div className="space-y-2.5 pt-2">
              <div className="h-4 w-2/5 animate-pulse rounded bg-slate-100" />
              <div className="h-3.5 w-full animate-pulse rounded bg-slate-100" />
              <div className="h-3.5 w-11/12 animate-pulse rounded bg-slate-100" />
            </div>
            <div className="space-y-2.5 pt-2">
              <div className="h-4 w-1/3 animate-pulse rounded bg-slate-100" />
              <div className="h-3.5 w-full animate-pulse rounded bg-slate-100" />
              <div className="h-3.5 w-4/5 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
        </div>

        <p className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
          {t.verdict.privacyFooterNote}
        </p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div
        role="alert"
        className="flex h-full min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-6"
      >
        <div className="min-w-0 space-y-4">
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
              <div className="min-w-0">
                <h2 className="text-base font-semibold text-red-900">{t.verdict.errorTitle}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-red-800 [overflow-wrap:anywhere]">
                  {errorMessage || 'An unexpected error occurred while contacting the analyzer.'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer sm:min-h-[42px] sm:w-auto sm:whitespace-nowrap sm:shrink-0"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.verdict.retryButton}</span>
            </button>

            {isSessionError && (
              <a
                href={
                  typeof window !== 'undefined'
                    ? `${window.location.origin}/__cookie_check.html?return_url=${encodeURIComponent(`${window.location.origin}/?__auto_close=1`)}`
                    : '/__cookie_check.html'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-blue-700 bg-blue-700 px-5 py-2 text-center text-sm font-semibold text-white hover:bg-blue-800 transition-colors sm:min-h-[42px] sm:w-auto sm:whitespace-nowrap sm:shrink-0"
              >
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Re-verify Preview Session</span>
              </a>
            )}
          </div>
        </div>

        <p className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
          {t.verdict.privacyFooterNote}
        </p>
      </div>
    );
  }

  if (status === 'idle' || !result) {
    return (
      <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">{t.verdict.emptyTitle}</h2>
            <p className="text-sm leading-relaxed text-slate-600">{t.verdict.emptySubtitle}</p>
          </div>

          <ol className="divide-y divide-slate-100 border-t border-slate-100">
            {t.verdict.emptySteps.map((step, index) => (
              <li key={step} className="flex items-start gap-3.5 py-3.5 text-sm text-slate-700">
                <span className="font-mono text-xs font-semibold tabular-nums text-blue-700 pt-0.5 shrink-0">
                  0{index + 1}.
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
          {t.verdict.privacyFooterNote}
        </p>
      </div>
    );
  }

  const style = RISK_STYLES[result.riskLevel];
  const RiskIcon = style.Icon;
  const languageMismatch = result.analyzedLanguage !== currentLanguage;

  return (
    <div
      aria-live="polite"
      className="flex h-full min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-6"
    >
      <div className="min-w-0 space-y-5">
        {/* Language Mismatch Re-Translate Offer */}
        {languageMismatch && (
          <div className="flex flex-col gap-3 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-3 text-xs text-blue-900 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-4">
            <span className="min-w-0 font-medium leading-relaxed">{t.verdict.translateBannerText}</span>
            <button
              type="button"
              onClick={onRetranslate}
              className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md bg-blue-700 px-3 py-1.5 text-center text-xs font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer sm:min-h-[32px] sm:w-auto sm:whitespace-nowrap sm:shrink-0"
            >
              <Languages className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.verdict.translateButton}</span>
            </button>
          </div>
        )}

        {/* Primary Semantic Risk Banner */}
        <div className={`rounded-lg border p-3.5 sm:p-4 ${style.surface} ${style.border}`}>
          <div className="flex items-start gap-3">
            <RiskIcon className={`mt-0.5 h-6 w-6 shrink-0 ${style.headingText}`} aria-hidden="true" />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <h2 className={`text-lg font-bold ${style.headingText}`}>
                  {t.verdict.riskLabels[result.riskLevel]}
                </h2>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span className="min-w-0 text-sm font-semibold text-slate-800 [overflow-wrap:anywhere]">
                  {result.scamType}
                </span>
              </div>
              <p className={`text-sm leading-relaxed [overflow-wrap:anywhere] ${style.bodyText}`}>
                {result.summary}
              </p>
            </div>
          </div>
        </div>

        {/* Extracted Screenshot Text Preview (only shown when image was checked) */}
        {result.extractedMessagePreview && (
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-500">{t.verdict.extractedTextLabel}</p>
            <p className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 [overflow-wrap:anywhere]">
              “{result.extractedMessagePreview}”
            </p>
          </div>
        )}

        {/* Supporting Safe Evidence First When Low Risk */}
        {result.riskLevel === 'LOW' && (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3.5 py-3 text-sm text-emerald-900 sm:px-4">
            <p className="font-semibold text-emerald-900">{t.verdict.legitimateHeading}</p>
            <p className="mt-1 leading-relaxed text-emerald-800 [overflow-wrap:anywhere]">
              {result.legitimateNote || t.verdict.noRedFlagsNote}
            </p>
          </div>
        )}

        {/* Red Flags Breakdown (Always shown for Medium/High; only shown as caution notes if present for Low) */}
        {(result.riskLevel !== 'LOW' || result.redFlags.length > 0) && (
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-slate-900">
              {result.riskLevel === 'LOW'
                ? t.verdict.cautionNotesHeading
                : t.verdict.redFlagsHeading}
            </h3>
            {result.redFlags.length > 0 ? (
              <ul className="divide-y divide-slate-100 border-y border-slate-100">
                {result.redFlags.map((flag, idx) => (
                  <li key={`${flag.pattern}-${idx}`} className="py-3">
                    <p className="text-sm font-semibold text-slate-900 [overflow-wrap:anywhere]">
                      {flag.pattern}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-600 [overflow-wrap:anywhere]">
                      {flag.explanation}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-600">{t.verdict.noRedFlagsNote}</p>
            )}
          </div>
        )}

        {/* Step-by-Step Safety Recommendations */}
        {result.safetyRecommendations.length > 0 && (
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-slate-900">{t.verdict.recommendationsHeading}</h3>
            <ol className="space-y-2">
              {result.safetyRecommendations.map((tip, idx) => (
                <li key={`${tip}-${idx}`} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="font-mono text-xs font-semibold tabular-nums text-blue-700 pt-0.5 shrink-0">
                    0{idx + 1}.
                  </span>
                  <span className="min-w-0 flex-1 leading-relaxed [overflow-wrap:anywhere]">{tip}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>

      {/* Verdict Footer Actions */}
      <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-center text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer sm:min-h-[40px] sm:w-auto sm:whitespace-nowrap sm:shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.verdict.checkAnotherButton}</span>
          </button>

          {result.riskLevel !== 'LOW' && (
            <button
              type="button"
              onClick={onOpenEmergencyModal}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-red-700 px-4 py-2 text-center text-xs font-semibold text-white hover:bg-red-800 transition-colors cursor-pointer sm:min-h-[40px] sm:w-auto sm:whitespace-nowrap sm:shrink-0"
            >
              <PhoneCall className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="font-mono tabular-nums">{t.verdict.reportCybercrimeButton}</span>
            </button>
          )}
        </div>
        <p className="text-xs text-slate-500">{t.verdict.privacyFooterNote}</p>
      </div>
    </div>
  );
}
