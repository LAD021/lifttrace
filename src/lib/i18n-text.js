// Message `key` from the locale files for code outside .svelte components (stores, lib).
import { get } from 'svelte/store';
import { _ } from 'svelte-i18n';

export function i18nText(key, options) {
  try {
    return get(_)(key, options);
  } catch {
    return key; // the locale is not set yet (the app is still starting)
  }
}
