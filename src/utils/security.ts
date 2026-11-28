const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F]/g;

/**
 * Strips ASCII control characters and limits length for user-editable display fields.
 */
export function sanitizeCardField(value: string, maxLength = 80): string {
  return value.replace(CONTROL_CHARS_RE, '').slice(0, maxLength);
}

/**
 * Escapes XML/SVG metacharacters to prevent injection inside generated SVG exports.
 */
export function escapeXml(value: string, maxLength = 120): string {
  return sanitizeCardField(value, maxLength)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Safely reads and validates JSON from localStorage without throwing on corruption.
 */
export function safeStorageGet<T>(
  key: string,
  validate: (parsed: unknown) => parsed is T,
  fallback: T
): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    return validate(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Safely persists JSON to localStorage, ignoring storage quota or privacy-mode errors.
 */
export function safeStorageSet(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage unavailable (private mode or quota reached)
  }
}
