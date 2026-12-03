import { useRef, useState } from 'react';
import type { ChangeEvent, DragEvent, FormEvent } from 'react';
import {
  FileText,
  Image as ImageIcon,
  Loader2,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../data/translations';
import type { UITranslations } from '../data/translations';
import type { InputMode, LanguageCode, SampleMessage } from '../types/scam';
import { fileToBase64, formatBytes } from '../utils/privacyMask';

export interface UploadedScreenshot {
  fileName: string;
  fileSize: number;
  mimeType: string;
  base64: string;
  dataUrl: string;
}

interface AnalyzerInputProps {
  t: UITranslations;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  inputMode: InputMode;
  onInputModeChange: (mode: InputMode) => void;
  messageText: string;
  onMessageTextChange: (value: string) => void;
  screenshotContext: string;
  onScreenshotContextChange: (value: string) => void;
  screenshot: UploadedScreenshot | null;
  onScreenshotChange: (img: UploadedScreenshot | null) => void;
  maskSensitiveInfo: boolean;
  onMaskSensitiveInfoChange: (checked: boolean) => void;
  isLoading: boolean;
  validationError: string | null;
  onValidationError: (msg: string | null) => void;
  onAnalyze: () => void;
  onClear: () => void;
  onSelectSample: (sample: SampleMessage) => void;
}

const ALLOWED_IMAGE_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const MAX_TEXT_CHARS = 4000;

export function AnalyzerInput({
  t,
  language,
  onLanguageChange,
  inputMode,
  onInputModeChange,
  messageText,
  onMessageTextChange,
  screenshotContext,
  onScreenshotContextChange,
  screenshot,
  onScreenshotChange,
  maskSensitiveInfo,
  onMaskSensitiveInfoChange,
  isLoading,
  validationError,
  onValidationError,
  onAnalyze,
  onClear,
  onSelectSample,
}: AnalyzerInputProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  async function processFile(file: File | undefined) {
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      onValidationError(t.input.validationInvalidFile);
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      onValidationError(t.input.validationFileTooLarge);
      return;
    }

    try {
      const { base64, dataUrl } = await fileToBase64(file);
      onScreenshotChange({
        fileName: file.name,
        fileSize: file.size,
        mimeType: file.type,
        base64,
        dataUrl,
      });
      onValidationError(null);
    } catch {
      onValidationError(t.input.validationInvalidFile);
    }
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0];
    void processFile(selected);
    // Reset input value so selecting the same file again still triggers onChange
    event.target.value = '';
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    const dropped = event.dataTransfer.files?.[0];
    void processFile(dropped);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onAnalyze();
  }

  const hasContent =
    inputMode === 'text'
      ? messageText.trim().length > 0
      : screenshot !== null || screenshotContext.trim().length > 0;

  return (
    <form
      onSubmit={handleSubmit}
      className="flex h-full min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-6"
    >
      <div className="min-w-0 space-y-5">
        {/* Top Controls Row: Mode Tabs & Output Language Switcher */}
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Input method"
            className="grid w-full grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1 sm:inline-flex sm:w-auto sm:items-center"
          >
            <button
              type="button"
              role="tab"
              aria-selected={inputMode === 'text'}
              onClick={() => {
                onInputModeChange('text');
                onValidationError(null);
              }}
              className={`inline-flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-center text-xs font-semibold leading-tight transition-colors cursor-pointer sm:min-h-[38px] sm:px-3 sm:whitespace-nowrap sm:shrink-0 ${
                inputMode === 'text'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="min-w-0 break-words">{t.input.modeText}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={inputMode === 'screenshot'}
              onClick={() => {
                onInputModeChange('screenshot');
                onValidationError(null);
              }}
              className={`inline-flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-center text-xs font-semibold leading-tight transition-colors cursor-pointer sm:min-h-[38px] sm:px-3 sm:whitespace-nowrap sm:shrink-0 ${
                inputMode === 'screenshot'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="min-w-0 break-words">{t.input.modeScreenshot}</span>
            </button>
          </div>

          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-end sm:gap-2">
            <span className="text-xs font-medium text-slate-500">
              {t.input.languageLabel}
            </span>
            <div
              role="group"
              aria-label={t.input.languageLabel}
              className="grid w-full grid-cols-3 gap-0.5 rounded-lg bg-slate-100 p-1 sm:inline-flex sm:w-auto sm:items-center"
            >
              {LANGUAGE_OPTIONS.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => onLanguageChange(option.code)}
                  className={`min-h-[38px] rounded-md px-2 py-1 text-center text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer sm:min-h-[34px] sm:px-2.5 sm:shrink-0 ${
                    language === option.code
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Input Mode 1: Pasted Text */}
        {inputMode === 'text' ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
              <label
                htmlFor="suspicious-message-input"
                className="text-sm font-semibold text-slate-900"
              >
                {t.input.textLabel}
              </label>
              <span className="font-mono text-xs tabular-nums text-slate-500">
                {messageText.length.toLocaleString()} / {MAX_TEXT_CHARS.toLocaleString()}{' '}
                {t.input.charCountSuffix}
              </span>
            </div>

            <textarea
              id="suspicious-message-input"
              rows={7}
              maxLength={MAX_TEXT_CHARS}
              value={messageText}
              onChange={(event) => {
                onMessageTextChange(event.target.value);
                if (validationError) onValidationError(null);
              }}
              placeholder={t.input.textPlaceholder}
              className="w-full resize-y rounded-lg border border-slate-300 bg-slate-50/50 p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-colors"
            />

            {/* Optional Local PII Masking Toggle */}
            <label className="flex items-start gap-2.5 rounded-lg bg-slate-50 p-3 text-xs text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={maskSensitiveInfo}
                onChange={(event) => onMaskSensitiveInfoChange(event.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
              />
              <span className="min-w-0 leading-snug">
                <span className="font-medium text-slate-900">{t.input.maskToggleLabel}</span>
                <span className="mt-0.5 block text-slate-500">{t.input.maskToggleHint}</span>
              </span>
            </label>

            {/* Quick Realistic Indian Sample Triggers */}
            <div className="space-y-2 pt-1">
              <p className="text-xs font-medium text-slate-500">{t.input.samplesHeading}</p>
              <div className="flex flex-wrap gap-2">
                {t.samples.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => onSelectSample(sample)}
                    disabled={isLoading}
                    className="min-h-[40px] max-w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-left text-xs font-medium text-slate-700 hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-800 transition-colors cursor-pointer disabled:opacity-50 sm:min-h-[34px] sm:py-1.5 sm:whitespace-nowrap sm:shrink-0"
                  >
                    {sample.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Input Mode 2: Screenshot Upload */
          <div className="space-y-4">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileChange}
              className="hidden"
              aria-label={t.input.uploadButton}
            />

            {!screenshot ? (
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                className={`flex min-h-[190px] flex-col items-center justify-center rounded-lg border-2 border-dashed p-4 text-center transition-colors cursor-pointer sm:min-h-[210px] sm:p-6 ${
                  isDragging
                    ? 'border-blue-600 bg-blue-50/60'
                    : 'border-slate-300 bg-slate-50/60 hover:border-blue-400 hover:bg-slate-50'
                }`}
              >
                <Upload className="mb-3 h-8 w-8 text-slate-400" aria-hidden="true" />
                <p className="text-sm font-semibold text-slate-900">{t.input.uploadTitle}</p>
                <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-500">
                  {t.input.uploadSubtitle}
                </p>
                <span className="mt-4 inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0">
                  {t.input.uploadButton}
                </span>
              </div>
            ) : (
              <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 sm:p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {screenshot.fileName}
                    </p>
                    <p className="font-mono text-xs tabular-nums text-slate-500">
                      {formatBytes(screenshot.fileSize)}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="min-h-[38px] rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50 cursor-pointer sm:min-h-[34px]"
                    >
                      {t.input.changeImage}
                    </button>
                    <button
                      type="button"
                      onClick={() => onScreenshotChange(null)}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-red-700 whitespace-nowrap shrink-0 hover:bg-red-50 cursor-pointer sm:min-h-[34px]"
                    >
                      <Trash2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.input.removeImage}</span>
                    </button>
                  </div>
                </div>
                <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
                  <img
                    src={screenshot.dataUrl}
                    alt="Uploaded suspicious message screenshot preview"
                    className="max-h-56 w-full object-contain"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="screenshot-context-input"
                className="text-xs font-medium text-slate-700"
              >
                {t.input.optionalCaptionLabel}
              </label>
              <input
                id="screenshot-context-input"
                type="text"
                maxLength={500}
                value={screenshotContext}
                onChange={(event) => onScreenshotContextChange(event.target.value)}
                placeholder={t.input.optionalCaptionPlaceholder}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>
          </div>
        )}

        {/* Validation Banner */}
        {validationError && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
          >
            {validationError}
          </p>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="mt-6 flex flex-col-reverse gap-2.5 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <button
          type="button"
          onClick={onClear}
          disabled={isLoading || !hasContent}
          className="min-h-[44px] w-full rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed sm:min-h-[42px] sm:w-auto sm:whitespace-nowrap sm:shrink-0"
        >
          {t.input.clearButton}
        </button>

        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:min-h-[44px] sm:w-auto sm:whitespace-nowrap sm:shrink-0"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
              <span>{t.input.analyzingButton}</span>
            </>
          ) : (
            <>
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.input.analyzeButton}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
