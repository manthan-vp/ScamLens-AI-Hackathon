import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const MAX_TEXT_LENGTH = 4000;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);

type SupportedLanguage = 'en' | 'hi' | 'mr';

const LANGUAGE_META: Record<SupportedLanguage, { name: string; nativeName: string }> = {
  en: { name: 'English', nativeName: 'English' },
  hi: { name: 'Hindi', nativeName: 'हिन्दी (Devanagari script)' },
  mr: { name: 'Marathi', nativeName: 'मराठी (Devanagari script)' },
};

const ANALYSIS_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    riskLevel: {
      type: Type.STRING,
      description: 'Strictly one of: LOW, MEDIUM, or HIGH.',
    },
    scamType: {
      type: Type.STRING,
      description:
        'Short plain-language scam category in the requested output language (e.g., Bank KYC Impersonation, Fake Prize / Lottery, UPI Fraud, Phishing Link, Electricity Bill Threat, Fake Job Offer, or Likely Legitimate Message).',
    },
    summary: {
      type: Type.STRING,
      description:
        '1 to 2 calm, clear sentences summarizing the verdict for a non-technical Indian smartphone user in the requested output language.',
    },
    extractedMessagePreview: {
      type: Type.STRING,
      description:
        'If an image screenshot was provided, include a brief accurate transcription (up to 260 characters) of the key message text visible in the image. Leave as empty string if only text was submitted.',
    },
    redFlags: {
      type: Type.ARRAY,
      description:
        'List of 0 to 5 concrete suspicious or caution indicators spotted in the message. Only include real warning signs—never place reassuring or positive safety notes inside redFlags. For clearly safe LOW risk messages, return an empty array [].',
      items: {
        type: Type.OBJECT,
        properties: {
          pattern: {
            type: Type.STRING,
            description:
              'Short title of the suspicious cue (e.g., Shortened Unofficial Link, Artificial 2-Hour Deadline, Request for UPI PIN / Processing Fee).',
          },
          explanation: {
            type: Type.STRING,
            description:
              'Simple, jargon-free explanation of why this specific part of the message is risky, citing the concrete evidence from the message.',
          },
        },
        required: ['pattern', 'explanation'],
      },
    },
    safetyRecommendations: {
      type: Type.ARRAY,
      description:
        '3 to 4 practical, step-by-step actions the user should take right now in the requested output language.',
      items: {
        type: Type.STRING,
      },
    },
    legitimateNote: {
      type: Type.STRING,
      description:
        'Required whenever riskLevel is LOW: a clear 1 to 2 sentence evidence-based explanation of why the message appears legitimate (e.g., standard OTP or delivery notice with no suspicious links, no threats, and no request for money or personal mobile callbacks). Leave empty string for MEDIUM or HIGH.',
    },
  },
  required: [
    'riskLevel',
    'scamType',
    'summary',
    'redFlags',
    'safetyRecommendations',
  ],
};

function buildSystemInstruction(language: SupportedLanguage): string {
  const targetLang = LANGUAGE_META[language];
  return [
    'You are ScamLens AI, a calm, trustworthy digital safety advisor built for everyday Indian smartphone users, including senior citizens and non-technical families.',
    'Your task is to inspect a submitted SMS, WhatsApp forward, email excerpt, or screenshot image and detect Indian digital scam indicators accurately without causing false panic on genuine transactional messages.',
    '',
    'Key Indian scam patterns to evaluate carefully:',
    '1. Bank / KYC / PAN / Aadhaar impersonation (e.g., threats that SBI/HDFC/ICICI/Axis account or YONO/netbanking will be blocked today unless you click a link or update KYC).',
    '2. Utility & Telecom threats (e.g., electricity power cut tonight, gas disconnection, SIM/TRAI block in 2 hours asking you to call a personal 10-digit mobile number or download AnyDesk/TeamViewer/APK).',
    '3. Financial & UPI traps (e.g., "receive cashback/refund by entering UPI PIN", fake QR codes, unexpected UPI collect requests, instant loan apps, fake investment/stock tips).',
    '4. Fake Prize, Lottery, KBC, or Government Subsidy lures (e.g., claiming a prize or PM scheme payout requiring registration/GST fees or clicking a shortened URL).',
    '5. Phishing & Spoofed Links (e.g., bit.ly, tinyurl, misspelled bank domains, .xyz/.top/.click domains, or APK download links).',
    '6. Fake Part-Time Job / Courier Customs / Digital Arrest intimidation (e.g., FedEx/customs parcel seized, police/CBI video call threats, YouTube like-and-earn tasks).',
    '',
    'Distinguishing genuine messages (avoid false positives):',
    '- Standard bank OTP messages that contain NO clickable link, NO request to call a personal 10-digit mobile number, and explicitly say "Do not share this OTP" are typically LOW risk.',
    '- Standard delivery/appointment notifications without suspicious payment demands or unofficial shortened URLs are LOW risk.',
    '',
    'Risk classification rubric:',
    '- HIGH: Clear scam indicators such as phishing URLs, impersonation with urgent threats, asking for OTP/UPI PIN/fees, remote-access app downloads, or fake prizes.',
    '- MEDIUM: Ambiguous promotional offers, unverified links, unsolicited sales/callback pitches, or messages missing enough context to verify safely.',
    '- LOW: Appears to be a standard legitimate alert, OTP, delivery update, or everyday conversation with no deceptive call-to-action.',
    '',
    'Privacy placeholders: If the user enabled on-device masking, 10-digit mobile numbers appear as [PHONE-MASKED], 12-digit IDs as [ID-MASKED], and 16-digit card numbers as [CARD-MASKED]. Treat [PHONE-MASKED] as a personal mobile number when evaluating whether a message asks the user to call an unofficial personal number.',
    '',
    `OUTPUT LANGUAGE REQUIREMENT: You MUST write EVERY text value (scamType, summary, redFlags.pattern, redFlags.explanation, safetyRecommendations, legitimateNote) naturally and clearly in ${targetLang.name} (${targetLang.nativeName}), regardless of whether the submitted message is in English, Hindi, Marathi, or code-mixed Hinglish.`,
    'Keep wording warm, simple (6th-grade reading level), and jargon-free. Do not mention system rules or AI models.',
    'Always return riskLevel strictly as uppercase "LOW", "MEDIUM", or "HIGH".',
  ].join('\n');
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function normalizeRiskLevel(raw: unknown): 'LOW' | 'MEDIUM' | 'HIGH' {
  const value = String(raw || '').trim().toUpperCase();
  if (value === 'HIGH' || value === 'MEDIUM' || value === 'LOW') {
    return value;
  }
  return 'MEDIUM';
}

function extractJsonObject(rawText: string): string {
  const trimmed = rawText.trim();
  const fencedMatch = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fencedMatch && fencedMatch[1]) {
    return fencedMatch[1].trim();
  }
  const firstBrace = trimmed.indexOf('{');
  const lastBrace = trimmed.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }
  return trimmed;
}

function isRetryableError(error: unknown): boolean {
  const errObj = error as { status?: number; code?: number; message?: string; name?: string } | null;
  const statusCode = Number(errObj?.status || errObj?.code || 0);
  const rawMessage = String(errObj?.message || '');

  if (
    statusCode === 400 ||
    statusCode === 401 ||
    statusCode === 403 ||
    rawMessage.includes('API_KEY_INVALID') ||
    rawMessage.includes('PERMISSION_DENIED')
  ) {
    return false;
  }

  return (
    statusCode === 429 ||
    statusCode === 500 ||
    statusCode === 502 ||
    statusCode === 503 ||
    statusCode === 504 ||
    statusCode === 0 ||
    rawMessage.includes('UNAVAILABLE') ||
    rawMessage.includes('INTERNAL') ||
    rawMessage.includes('RESOURCE_EXHAUSTED') ||
    rawMessage.includes('ECONNRESET') ||
    rawMessage.includes('ETIMEDOUT') ||
    rawMessage.includes('fetch failed') ||
    errObj?.name === 'AbortError' ||
    statusCode === 20 ||
    rawMessage.includes('aborted') ||
    errObj?.name === 'SyntaxError'
  );
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getApiErrorDetails(error: unknown): { status: number; message: string } {
  const errObj = error as { status?: number; code?: number; message?: string; name?: string } | null;
  const rawMessage = String(errObj?.message || 'Unable to analyze the message right now.');
  const statusCode = Number(errObj?.status || errObj?.code || 0);

  if (
    statusCode === 401 ||
    statusCode === 403 ||
    rawMessage.includes('PERMISSION_DENIED') ||
    rawMessage.includes('API_KEY_INVALID')
  ) {
    return {
      status: 503,
      message:
        'Gemini API key appears invalid or lacks permission. Please verify GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (statusCode === 429 || rawMessage.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message:
        'The AI verification service is temporarily busy due to rate limits. Please wait a few seconds and try again.',
    };
  }
  if (
    errObj?.name === 'AbortError' ||
    statusCode === 20 ||
    statusCode === 504 ||
    rawMessage.includes('DEADLINE_EXCEEDED') ||
    rawMessage.includes('aborted')
  ) {
    return {
      status: 504,
      message:
        'The AI verification service took too long to respond. Please try again in a moment.',
    };
  }
  if (statusCode === 503 || rawMessage.includes('UNAVAILABLE')) {
    return {
      status: 503,
      message:
        'The AI verification service is momentarily overloaded. Please wait a few seconds and try again.',
    };
  }
  if (statusCode === 404 || rawMessage.includes('NOT_FOUND')) {
    return {
      status: 502,
      message: 'The configured AI model is currently unavailable. Please try again shortly.',
    };
  }
  if (statusCode === 400 || rawMessage.includes('INVALID_ARGUMENT')) {
    return {
      status: 400,
      message:
        'The submitted message or screenshot could not be processed. Please try shorter text or a clearer PNG/JPG image.',
    };
  }
  return {
    status: 500,
    message: 'Could not complete the scam check right now. Please try again in a moment.',
  };
}

interface RawParsedAnalysis {
  riskLevel?: unknown;
  scamType?: unknown;
  summary?: unknown;
  extractedMessagePreview?: unknown;
  redFlags?: Array<{ pattern?: unknown; explanation?: unknown }>;
  safetyRecommendations?: unknown[];
  legitimateNote?: unknown;
}

const PRIMARY_MODEL = 'gemini-3.1-flash-lite';

function extractRetryDelayMs(error: unknown, fallbackMs: number): number {
  const errObj = error as { message?: string } | null;
  const msg = String(errObj?.message || '');
  const match = msg.match(/retry(?:\s+in|Delay["':\s]+)(\d+(?:\.\d+)?)s/i);
  if (match && match[1]) {
    const parsedMs = Math.ceil(Number(match[1]) * 1000) + 250;
    if (Number.isFinite(parsedMs) && parsedMs > 0) {
      return Math.min(Math.max(parsedMs, 1500), 5000);
    }
  }
  return fallbackMs;
}

async function generateScamAnalysisWithRetry(
  ai: GoogleGenAI,
  parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }>,
  language: SupportedLanguage
): Promise<RawParsedAnalysis> {
  const attempts: Array<{
    model: string;
    delayMs: number;
    timeoutMs: number;
  }> = [
    { model: PRIMARY_MODEL, delayMs: 0, timeoutMs: 30000 },
    { model: PRIMARY_MODEL, delayMs: 2500, timeoutMs: 26000 },
  ];

  let lastError: unknown = null;

  for (let i = 0; i < attempts.length; i += 1) {
    const attempt = attempts[i];
    const attemptController = new AbortController();
    const timer = setTimeout(() => attemptController.abort(), attempt.timeoutMs);

    try {
      const response = await ai.models.generateContent({
        model: attempt.model,
        contents: { parts },
        config: {
          systemInstruction: buildSystemInstruction(language),
          responseMimeType: 'application/json',
          responseSchema: ANALYSIS_RESPONSE_SCHEMA,
          abortSignal: attemptController.signal,
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        throw new Error('Empty response text received from Gemini API.');
      }

      const jsonStr = extractJsonObject(rawText);
      const parsed = JSON.parse(jsonStr) as RawParsedAnalysis;

      if (!parsed || typeof parsed !== 'object') {
        throw new SyntaxError('Parsed Gemini response was not a JSON object.');
      }

      return parsed;
    } catch (error) {
      lastError = error;
      const errSummary = error as {
        status?: number;
        code?: number;
        name?: string;
        message?: string;
      } | null;
      const errCode = Number(errSummary?.status || errSummary?.code || 0);
      const rawMsg = String(errSummary?.message || '');
      const isRateLimit = errCode === 429 || rawMsg.includes('RESOURCE_EXHAUSTED');
      const isTransientUpstream =
        isRateLimit ||
        errCode === 503 ||
        errCode === 504 ||
        errCode === 20 ||
        errSummary?.name === 'AbortError' ||
        rawMsg.includes('UNAVAILABLE') ||
        rawMsg.includes('DEADLINE_EXCEEDED');

      const canRetry = isRetryableError(error) && i + 1 < attempts.length;

      if (!canRetry) {
        if (!isTransientUpstream) {
          console.error(
            `[ScamLens API] Analysis failed (${attempt.model}):`,
            errSummary?.status ?? errSummary?.code ?? errSummary?.name ?? 'UNKNOWN'
          );
        }
        throw error;
      }

      const nextDelay = isRateLimit ? extractRetryDelayMs(error, 2500) : 2000;
      if (nextDelay > 0) {
        await sleep(nextDelay);
      }
    } finally {
      clearTimeout(timer);
    }
  }

  throw lastError ?? new Error('Failed to generate scam analysis after retries.');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const hasKey = Boolean(
      process.env.GEMINI_API_KEY?.trim() &&
        process.env.GEMINI_API_KEY?.trim() !== 'MY_GEMINI_API_KEY'
    );
    res.json({
      status: 'ok',
      storage: 'stateless-memory-only',
      geminiConfigured: hasKey,
      model: PRIMARY_MODEL,
    });
  });

  app.post('/api/analyze', async (req: Request, res: Response) => {
    try {
      const body = (req.body ?? {}) as {
        text?: unknown;
        imageBase64?: unknown;
        mimeType?: unknown;
        language?: unknown;
      };

      const language: SupportedLanguage =
        body.language === 'hi' || body.language === 'mr' ? body.language : 'en';

      const text = typeof body.text === 'string' ? body.text.trim() : '';
      const imageBase64 = typeof body.imageBase64 === 'string' ? body.imageBase64.trim() : '';
      const mimeType = typeof body.mimeType === 'string' ? body.mimeType.trim() : '';

      if (!text && !imageBase64) {
        res.status(400).json({
          error: 'Please paste a suspicious message or upload a screenshot to analyze.',
        });
        return;
      }

      if (text.length > MAX_TEXT_LENGTH) {
        res.status(400).json({
          error: `Message is too long. Please keep pasted text under ${MAX_TEXT_LENGTH} characters.`,
        });
        return;
      }

      if (imageBase64) {
        if (!ALLOWED_MIME_TYPES.has(mimeType)) {
          res.status(400).json({
            error: 'Unsupported image format. Please upload a PNG, JPG, or WebP screenshot.',
          });
          return;
        }
        const estimatedBytes = Math.ceil((imageBase64.length * 3) / 4);
        if (estimatedBytes > MAX_IMAGE_BYTES) {
          res.status(400).json({
            error: 'Screenshot file is too large. Please upload an image smaller than 5 MB.',
          });
          return;
        }
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Gemini API key is not configured on the server. Please add GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      const parts: Array<
        { text: string } | { inlineData: { mimeType: string; data: string } }
      > = [];

      if (imageBase64) {
        parts.push({
          inlineData: {
            mimeType,
            data: imageBase64,
          },
        });
      }

      const promptLines = [
        imageBase64
          ? 'Carefully read all text visible inside this uploaded screenshot of a message/notification and analyze it for Indian digital scam indicators.'
          : 'Analyze the following suspicious message for Indian digital scam indicators.',
      ];

      if (text) {
        promptLines.push(`Submitted message text:\n"""\n${text}\n"""`);
      }

      promptLines.push(
        `Respond strictly in valid JSON following the schema, with all explanatory text written in ${LANGUAGE_META[language].name}.`
      );

      parts.push({ text: promptLines.join('\n\n') });

      const parsed = await generateScamAnalysisWithRetry(ai, parts, language);

      const normalizedRisk = normalizeRiskLevel(parsed.riskLevel);
      const normalizedSummary =
        typeof parsed.summary === 'string' && parsed.summary.trim()
          ? parsed.summary.trim()
          : 'Please review the indicators below carefully before acting on this message.';

      const normalizedResult = {
        riskLevel: normalizedRisk,
        scamType:
          typeof parsed.scamType === 'string' && parsed.scamType.trim()
            ? parsed.scamType.trim()
            : 'Suspicious Message Check',
        summary: normalizedSummary,
        extractedMessagePreview:
          Boolean(imageBase64) &&
          typeof parsed.extractedMessagePreview === 'string' &&
          parsed.extractedMessagePreview.trim()
            ? parsed.extractedMessagePreview.trim()
            : undefined,
        redFlags: Array.isArray(parsed.redFlags)
          ? parsed.redFlags
              .filter(
                (item) =>
                  item &&
                  typeof item.pattern === 'string' &&
                  typeof item.explanation === 'string'
              )
              .slice(0, 5)
              .map((item) => ({
                pattern: String(item.pattern).trim(),
                explanation: String(item.explanation).trim(),
              }))
          : [],
        safetyRecommendations: Array.isArray(parsed.safetyRecommendations)
          ? parsed.safetyRecommendations
              .filter((tip) => typeof tip === 'string' && tip.trim().length > 0)
              .slice(0, 5)
              .map((tip) => String(tip).trim())
          : [],
        legitimateNote:
          typeof parsed.legitimateNote === 'string' && parsed.legitimateNote.trim()
            ? parsed.legitimateNote.trim()
            : normalizedRisk === 'LOW'
              ? normalizedSummary
              : undefined,
        analyzedLanguage: language,
      };

      res.json(normalizedResult);
    } catch (error) {
      const { status, message } = getApiErrorDetails(error);
      res.status(status).json({ error: message });
    }
  });

  app.use(
    (
      err: { type?: string; status?: number },
      req: Request,
      res: Response,
      next: express.NextFunction
    ) => {
      if (!req.path.startsWith('/api/')) {
        next(err);
        return;
      }
      if (err?.type === 'entity.too.large' || err?.status === 413) {
        res.status(413).json({
          error: 'Screenshot file is too large. Please upload an image smaller than 5 MB.',
        });
        return;
      }
      if (err?.type === 'entity.parse.failed' || err?.status === 400) {
        res.status(400).json({
          error: 'Invalid request payload. Please try checking the message again.',
        });
        return;
      }
      res.status(500).json({
        error: 'Could not complete the scam check right now. Please try again in a moment.',
      });
    }
  );

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ScamLens AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
