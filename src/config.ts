// Facts about the product that the site depends on. Change them here only.

/**
 * Must match the app's sign-up mode (Admin → Server):
 * 'soon' while nobody new can get in from this site (notes and FAQ say "Coming soon"),
 * 'invite' while new people need an invite link, 'open' when anyone can sign up.
 * It changes the call to action, the first step and the FAQ in both languages.
 */
export const SIGNUPS: 'soon' | 'invite' | 'open' = 'soon';

export type Locale = 'en' | 'es';

/** A path inside the site, with the GitHub Pages base path in front. */
export function sitePath(path = ''): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
}

export const homePath = (locale: Locale): string => sitePath(locale === 'es' ? 'es/' : '');

/**
 * The privacy policy (src/i18n/privacy.ts). It is left out of the published site,
 * and nothing links to it, until `operator` names the person or company
 * responsible for Casawiz. `npm run dev` always shows it, for review.
 * Before filling it in, check that `email` really receives mail.
 */
export const PRIVACY = {
  operator: 'Casawiz Corp',
  email: 'privacy@casawizapp.com',
  /** Change it whenever the meaning of the policy changes. */
  updated: '2026-12-30',
};

export const PRIVACY_PUBLISHED = PRIVACY.operator !== '';

const PRIVACY_SLUG = { en: 'privacy/', es: 'es/privacidad/' };
export const privacyPath = (locale: Locale): string => sitePath(PRIVACY_SLUG[locale]);

/** A page of the demo (src/demo-data.ts); `page` is '' or ends in a slash. */
export const demoPath = (locale: Locale, page = ''): string => `${homePath(locale)}demo/${page}`;
