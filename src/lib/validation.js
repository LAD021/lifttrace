import { i18nText } from './i18n-text.js';

/**
 * Password rules — single source of truth. Mirrors the server's validator
 * in server/routes/auth.js. Any change here should be reflected there too.
 *
 * Required:
 *   - 8+ characters
 *   - at least one lowercase
 *   - at least one uppercase
 *   - at least one digit
 *   - at least one special character
 */
export function validatePassword(pw) {
  if (!pw || pw.length < 8) return i18nText('validation_ext.password_must_least_characters');
  if (!/[a-z]/.test(pw)) return i18nText('validation_ext.password_must_include_lowercase_letter');
  if (!/[A-Z]/.test(pw)) return i18nText('validation_ext.password_must_include_uppercase_letter');
  if (!/[0-9]/.test(pw)) return i18nText('validation_ext.password_must_include_number');
  if (!/[^a-zA-Z0-9]/.test(pw)) return i18nText('validation_ext.password_must_include_special_character');
  return null;
}

/** Return a 0–4 strength score + label for UI indicators. */
export function passwordStrength(pw) {
  if (!pw) return { score: 0, label: '' };
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^a-zA-Z0-9]/.test(pw)) score++;
  score = Math.min(4, score);
  const labels = ['Too weak', 'Weak', 'Fair', 'Strong', 'Very strong'];
  return { score, label: labels[score] };
}
