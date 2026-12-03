import { ArrowUpRight } from 'lucide-react';
import type { UITranslations } from '../data/translations';

interface ScamGuideSectionProps {
  t: UITranslations;
  onLoadSampleById: (sampleId: string) => void;
}

export function ScamGuideSection({ t, onLoadSampleById }: ScamGuideSectionProps) {
  return (
    <section id="common-scams" className="scroll-mt-20 border-t border-slate-200 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {t.scamGuide.heading}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{t.scamGuide.subheading}</p>
        </div>

        <div className="mt-6 grid gap-5 sm:mt-8 sm:gap-6 md:grid-cols-2">
          {t.scamGuide.items.map((item) => (
            <article
              key={item.id}
              className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-6"
            >
              <div className="space-y-3">
                <p className="text-xs font-medium text-slate-500">{item.exampleTag}</p>
                <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>

                <div className="space-y-3 border-t border-slate-100 pt-3 text-sm leading-relaxed">
                  <div>
                    <p className="text-xs font-semibold text-red-800">{t.scamGuide.watchOutLabel}</p>
                    <p className="mt-1 text-slate-700">{item.watchOutFor}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-emerald-800">
                      {t.scamGuide.safeHabitLabel}
                    </p>
                    <p className="mt-1 text-slate-700">{item.safeHabit}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-2">
                <button
                  type="button"
                  onClick={() => onLoadSampleById(item.sampleId)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-left text-sm font-semibold text-blue-700 hover:text-blue-900 hover:underline underline-offset-4 transition-colors cursor-pointer sm:min-h-[38px] sm:whitespace-nowrap sm:shrink-0"
                >
                  <span>{t.scamGuide.trySampleLabel}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
