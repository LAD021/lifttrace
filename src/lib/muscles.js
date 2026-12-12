// Display-side helpers for the body-map. The heavy lifting (aggregating
// completed sets by muscle in the 18-slug vocabulary) happens server-side
// in server/routes/stats.js muscle-effective-sets, so this file only
// carries what the SVG needs to render.
//
// The 18 slugs + spelling alias table were ported from openGym
// (github.com/DuarteSantos8/openGym, AGPL-3.0) as part of the LT muscle-
// map port. See NOTICE-style comment in bodyPaths.js for SVG geometry
// attribution.

import { i18nText } from './i18n-text.js';

// Head-to-toe order so any list built from this reads top-down like a body.
export const MUSCLES = [
  'trapezius', 'deltoids', 'chest', 'upper-back', 'serratus',
  'biceps', 'triceps', 'forearm',
  'abs', 'obliques', 'lower-back',
  'gluteal', 'quadriceps', 'hamstring', 'adductors', 'hip-flexors',
  'calves', 'tibialis',
];

// Drawn as silhouette, never shaded — they carry no training load.
export const INERT = ['head', 'hair', 'neck', 'hands', 'feet', 'knees', 'ankles'];

// Display names, read in the interface language (muscle_name_ext.* in the locale files).
export const MUSCLE_NAME = {
  get trapezius() { return i18nText('muscle_name_ext.traps'); }, get deltoids() { return i18nText('muscle_name_ext.shoulders'); }, get chest() { return i18nText('muscle_name_ext.chest'); }, get ['upper-back']() { return i18nText('muscle_name_ext.upper_back'); },
  get serratus() { return i18nText('muscle_name_ext.serratus'); }, get biceps() { return i18nText('muscle_name_ext.biceps'); }, get triceps() { return i18nText('muscle_name_ext.triceps'); }, get forearm() { return i18nText('muscle_name_ext.forearms'); },
  get abs() { return i18nText('muscle_name_ext.abs'); }, get obliques() { return i18nText('muscle_name_ext.obliques'); }, get ['lower-back']() { return i18nText('muscle_name_ext.lower_back'); }, get gluteal() { return i18nText('muscle_name_ext.glutes'); },
  get quadriceps() { return i18nText('muscle_name_ext.quads'); }, get hamstring() { return i18nText('muscle_name_ext.hamstrings'); }, get adductors() { return i18nText('muscle_name_ext.adductors'); },
  get ['hip-flexors']() { return i18nText('muscle_name_ext.hip_flexors'); }, get calves() { return i18nText('muscle_name_ext.calves'); }, get tibialis() { return i18nText('muscle_name_ext.shins'); },
};

/**
 * Shade buckets 0…4 per muscle, relative to the hardest-worked muscle in
 * the same window. Relative not absolute on purpose: the map answers "is
 * my training balanced", which only means anything as a comparison within
 * one period.
 */
export function levelsOf(load) {
  const max = Math.max(0, ...MUSCLES.map(m => load[m] || 0));
  const lv = {};
  for (const m of MUSCLES) {
    const v = load[m] || 0;
    lv[m] = !v ? 0 : max <= 0 ? 0 : Math.max(1, Math.min(4, Math.ceil((v / max) * 4)));
  }
  return lv;
}

/** Muscles sorted hardest-worked first; untrained ones last, in body order. */
export function rankOf(load) {
  const worked = MUSCLES.filter(m => (load[m] || 0) > 0).sort((a, b) => (load[b] || 0) - (load[a] || 0));
  const missed = MUSCLES.filter(m => !((load[m] || 0) > 0));
  return { worked, missed };
}
