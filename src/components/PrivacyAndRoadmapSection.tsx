import { Lock, Smartphone } from 'lucide-react';
import type { UITranslations } from '../data/translations';

interface PrivacyAndRoadmapSectionProps {
  t: UITranslations;
}

export function PrivacyAndRoadmapSection({ t }: PrivacyAndRoadmapSectionProps) {
  return (
    <>
      {/* Privacy Architecture Section */}
      <section id="privacy" className="scroll-mt-20 border-t border-slate-200 bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.nav.privacy}</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {t.privacySection.heading}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              {t.privacySection.subheading}
            </p>
          </div>

          <div className="mt-6 grid gap-6 sm:mt-8 sm:gap-8 md:grid-cols-3">
            {t.privacySection.pillars.map((pillar, idx) => (
              <div key={pillar.title} className="min-w-0 space-y-2 border-t border-slate-200 pt-5">
                <p className="font-mono text-xs font-semibold tabular-nums text-slate-400">
                  0{idx + 1}
                </p>
                <h3 className="text-base font-bold text-slate-900">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Android Permission-Based SMS Roadmap */}
      <section
        id="android-roadmap"
        className="scroll-mt-20 border-t border-slate-200 bg-slate-50 py-10 sm:py-14"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.nav.androidPlan}</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {t.androidSection.heading}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              {t.androidSection.subheading}
            </p>
            <p className="pt-1 text-xs font-medium text-slate-500">{t.androidSection.policyNote}</p>
          </div>

          <div className="mt-6 grid gap-5 sm:mt-8 sm:gap-6 lg:grid-cols-3">
            {t.androidSection.steps.map((step) => (
              <div
                key={step.phase}
                className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-6"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-blue-700">{step.phase}</span>
                    <span aria-hidden="true">·</span>
                    <span>{step.permissionLevel}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{step.description}</p>
                </div>

                <p className="mt-5 border-t border-slate-100 pt-3.5 text-xs leading-relaxed text-slate-600">
                  {step.safeguard}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
