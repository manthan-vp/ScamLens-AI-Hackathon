/**
 * Masks common sensitive numeric patterns locally in the browser before dispatch:
 * - 12-digit ID numbers (e.g., Aadhaar formatted as 1234 5678 9012 or 123456789012)
 * - 10-digit Indian mobile numbers (optionally prefixed with +91 or 0)
 * Note: Preserves short 4-digit helplines (1930) and standard currency amounts.
 */
export function maskSensitiveNumbers(rawText: string): string {
  let masked = rawText;

  // Mask 16-digit debit/credit card numbers before 12-digit IDs so no trailing digits leak
  masked = masked.replace(/\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g, '[CARD-MASKED]');

  // Mask 12-digit ID patterns (e.g., Aadhaar formatted as 1234 5678 9012 or 123456789012)
  masked = masked.replace(/\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g, '[ID-MASKED]');

  // Mask 10-digit Indian mobile numbers (+91 / 91 / 0 prefix optional)
  masked = masked.replace(
    /(?:\+91[\s-]?|(?<!\d)0)?[6-9]\d{4}[\s-]?\d{5}\b/g,
    '[PHONE-MASKED]'
  );

  return masked;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function fileToBase64(file: File): Promise<{ base64: string; dataUrl: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      if (commaIdx === -1) {
        reject(new Error('Could not read the selected image file.'));
        return;
      }
      resolve({
        base64: result.slice(commaIdx + 1),
        dataUrl: result,
      });
    };
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.readAsDataURL(file);
  });
}
