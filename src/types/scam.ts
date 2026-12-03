export type LanguageCode = 'en' | 'hi' | 'mr';

export type InputMode = 'text' | 'screenshot';

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export interface RedFlagItem {
  pattern: string;
  explanation: string;
}

export interface AnalysisResult {
  riskLevel: RiskLevel;
  scamType: string;
  summary: string;
  extractedMessagePreview?: string;
  redFlags: RedFlagItem[];
  safetyRecommendations: string[];
  legitimateNote?: string;
  analyzedLanguage: LanguageCode;
}

export interface AnalysisRequestPayload {
  text?: string;
  imageBase64?: string;
  mimeType?: string;
  language: LanguageCode;
}

export interface SampleMessage {
  id: string;
  label: string;
  category: string;
  text: string;
}
