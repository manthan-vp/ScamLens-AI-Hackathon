import { useState } from 'react';
import { AnalyzerInput } from './components/AnalyzerInput';
import type { UploadedScreenshot } from './components/AnalyzerInput';
import { EmergencyModal } from './components/EmergencyModal';
import { Header } from './components/Header';
import { PrivacyAndRoadmapSection } from './components/PrivacyAndRoadmapSection';
import { ScamGuideSection } from './components/ScamGuideSection';
import { VerdictPanel } from './components/VerdictPanel';
import { TRANSLATIONS } from './data/translations';
import type {
  AnalysisRequestPayload,
  AnalysisResult,
  InputMode,
  LanguageCode,
  SampleMessage,
} from './types/scam';
import { maskSensitiveNumbers } from './utils/privacyMask';

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [inputMode, setInputMode] = useState<InputMode>('text');
  const [messageText, setMessageText] = useState('');
  const [screenshotContext, setScreenshotContext] = useState('');
  const [screenshot, setScreenshot] = useState<UploadedScreenshot | null>(null);
  const [maskSensitiveInfo, setMaskSensitiveInfo] = useState(true);

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isSessionError, setIsSessionError] = useState(false);
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);

  const t = TRANSLATIONS[language];

  async function runAnalysis(targetLanguage: LanguageCode = language) {
    const activeRawText =
      inputMode === 'text' ? messageText.trim() : screenshotContext.trim();

    if (inputMode === 'text' && !activeRawText) {
      setValidationError(t.input.validationEmptyText);
      return;
    }

    if (inputMode === 'screenshot' && !screenshot) {
      setValidationError(t.input.validationNoImage);
      return;
    }

    setValidationError(null);
    setErrorMessage(null);
    setIsSessionError(false);
    setStatus('loading');

    const textToSend =
      activeRawText && maskSensitiveInfo ? maskSensitiveNumbers(activeRawText) : activeRawText;

    const payload: AnalysisRequestPayload = {
      language: targetLanguage,
      ...(textToSend ? { text: textToSend } : {}),
      ...(inputMode === 'screenshot' && screenshot
        ? {
            imageBase64: screenshot.base64,
            mimeType: screenshot.mimeType,
          }
        : {}),
    };

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 75000);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        credentials: 'same-origin',
        redirect: 'manual',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (response.type === 'opaqueredirect') {
        setIsSessionError(true);
        throw new Error(
          'Your preview session verification expired. Please click "Re-verify Preview Session" to verify in a new browser tab, then click Try Again.'
        );
      }

      const contentType = response.headers.get('content-type') || '';
      const rawBody = await response.text();
      const trimmedBody = rawBody.trim();
      const lowerTrimmedBody = trimmedBody.toLowerCase();

      let data: (Partial<AnalysisResult> & { error?: string }) | null = null;
      if (trimmedBody.startsWith('{') || trimmedBody.startsWith('[') || contentType.includes('application/json')) {
        try {
          data = JSON.parse(rawBody) as Partial<AnalysisResult> & { error?: string };
        } catch {
          data = null;
        }
      }

      const isHtmlResponse =
        contentType.includes('text/html') ||
        lowerTrimmedBody.startsWith('<!doctype') ||
        lowerTrimmedBody.startsWith('<html') ||
        trimmedBody.startsWith('<');

      if (!response.ok) {
        if (isHtmlResponse || response.redirected) {
          setIsSessionError(true);
          throw new Error(
            'Your preview session verification expired and returned a verification page instead of analysis data. Please click "Re-verify Preview Session" to verify in a new browser tab, then click Try Again.'
          );
        }
        throw new Error(
          data?.error ||
            `Could not complete the scam check right now (status ${response.status}). Please try again.`
        );
      }

      if (isHtmlResponse || response.redirected) {
        setIsSessionError(true);
        throw new Error(
          'Your preview session verification expired and returned a verification page instead of analysis data. Please click "Re-verify Preview Session" to verify in a new browser tab, then click Try Again.'
        );
      }

      const rawRisk = typeof data?.riskLevel === 'string' ? data.riskLevel.trim().toUpperCase() : '';
      const normalizedRisk: AnalysisResult['riskLevel'] | null =
        rawRisk === 'LOW' || rawRisk === 'MEDIUM' || rawRisk === 'HIGH' ? rawRisk : null;

      if (!data || !normalizedRisk) {
        throw new Error(
          'Received an unexpected response from the verification server. Please try again.'
        );
      }

      const normalizedResult: AnalysisResult = {
        riskLevel: normalizedRisk,
        scamType:
          typeof data.scamType === 'string' && data.scamType.trim()
            ? data.scamType.trim()
            : 'Suspicious Message Check',
        summary:
          typeof data.summary === 'string' && data.summary.trim()
            ? data.summary.trim()
            : 'Please review the details below carefully before acting on this message.',
        extractedMessagePreview:
          typeof data.extractedMessagePreview === 'string' && data.extractedMessagePreview.trim()
            ? data.extractedMessagePreview.trim()
            : undefined,
        redFlags: Array.isArray(data.redFlags) ? data.redFlags : [],
        safetyRecommendations: Array.isArray(data.safetyRecommendations)
          ? data.safetyRecommendations
          : [],
        legitimateNote:
          typeof data.legitimateNote === 'string' && data.legitimateNote.trim()
            ? data.legitimateNote.trim()
            : undefined,
        analyzedLanguage:
          data.analyzedLanguage === 'hi' || data.analyzedLanguage === 'mr'
            ? data.analyzedLanguage
            : targetLanguage,
      };

      setResult(normalizedResult);
      setStatus('success');
    } catch (error) {
      const isTimeout = error instanceof DOMException && error.name === 'AbortError';
      const message = isTimeout
        ? 'The analysis took longer than expected. Please try again in a moment.'
        : error instanceof Error
          ? error.message
          : 'Could not reach the analysis service. Please check your connection and try again.';
      setErrorMessage(message);
      setStatus('error');
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  function handleClearAll() {
    setMessageText('');
    setScreenshotContext('');
    setScreenshot(null);
    setResult(null);
    setStatus('idle');
    setErrorMessage(null);
    setIsSessionError(false);
    setValidationError(null);
  }

  function handleSelectSample(sample: SampleMessage) {
    setInputMode('text');
    setScreenshot(null);
    setScreenshotContext('');
    setMessageText(sample.text);
    setValidationError(null);
    setErrorMessage(null);
    setIsSessionError(false);
    setStatus('idle');
    setResult(null);
  }

  function handleLoadSampleById(sampleId: string) {
    const match = t.samples.find((s) => s.id === sampleId);
    if (!match) return;
    handleSelectSample(match);
    const analyzerEl = document.getElementById('analyzer');
    analyzerEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-slate-50 text-slate-900">
      <Header t={t} onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)} />

      <main>
        {/* Hero & Primary Analyzer Workspace */}
        <section id="analyzer" className="scroll-mt-20 py-6 sm:py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-semibold leading-relaxed text-blue-700">{t.hero.kicker}</p>
              <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                {t.hero.title}
              </h1>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {t.hero.subtitle}
              </p>
              <p className="text-xs font-medium text-slate-500">{t.hero.privacyNote}</p>

              {/* Compact non-sticky quick jump links for mobile viewports */}
              <nav
                aria-label="Section shortcuts"
                className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-1 text-xs font-semibold text-blue-700 md:hidden"
              >
                <a href="#common-scams" className="whitespace-nowrap py-1.5 hover:underline">
                  {t.nav.scamGuide}
                </a>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <a href="#privacy" className="whitespace-nowrap py-1.5 hover:underline">
                  {t.nav.privacy}
                </a>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <a href="#android-roadmap" className="whitespace-nowrap py-1.5 hover:underline">
                  {t.nav.androidPlan}
                </a>
              </nav>
            </div>

            {/* Balanced Two-Column Analyzer Workspace */}
            <div className="mt-6 grid items-stretch gap-5 sm:mt-8 sm:gap-6 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-6">
                <AnalyzerInput
                  t={t}
                  language={language}
                  onLanguageChange={setLanguage}
                  inputMode={inputMode}
                  onInputModeChange={setInputMode}
                  messageText={messageText}
                  onMessageTextChange={setMessageText}
                  screenshotContext={screenshotContext}
                  onScreenshotContextChange={setScreenshotContext}
                  screenshot={screenshot}
                  onScreenshotChange={setScreenshot}
                  maskSensitiveInfo={maskSensitiveInfo}
                  onMaskSensitiveInfoChange={setMaskSensitiveInfo}
                  isLoading={status === 'loading'}
                  validationError={validationError}
                  onValidationError={setValidationError}
                  onAnalyze={() => void runAnalysis(language)}
                  onClear={handleClearAll}
                  onSelectSample={handleSelectSample}
                />
              </div>

              <div className="min-w-0 lg:col-span-6">
                <VerdictPanel
                  t={t}
                  currentLanguage={language}
                  status={status}
                  result={result}
                  errorMessage={errorMessage}
                  isSessionError={isSessionError}
                  onRetry={() => void runAnalysis(language)}
                  onReset={handleClearAll}
                  onRetranslate={() => void runAnalysis(language)}
                  onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Common Indian Scam Patterns Reference */}
        <ScamGuideSection t={t} onLoadSampleById={handleLoadSampleById} />

        {/* Privacy Guarantees & Future Android Roadmap */}
        <PrivacyAndRoadmapSection t={t} />
      </main>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto max-w-6xl space-y-2 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <p className="font-medium text-slate-800">{t.footer.tagline}</p>
            <p className="font-mono tabular-nums text-slate-600">{t.footer.helplineShort}</p>
          </div>
          <p className="text-xs leading-relaxed text-slate-500">{t.footer.disclaimer}</p>
        </div>
      </footer>

      <EmergencyModal
        t={t}
        isOpen={isEmergencyModalOpen}
        onClose={() => setIsEmergencyModalOpen(false)}
      />
    </div>
  );
}
