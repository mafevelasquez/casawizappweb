/** Facts about the product that the site depends on. Change them here only. */
export const APP_URL = 'https://app.casawizapp.com/';

/**
 * Must match the app's sign-up mode (Admin → Server):
 * 'invite' while new people need an invite link, 'open' when anyone can sign up.
 * It changes the call to action, the first step and the FAQ in both languages.
 */
export const SIGNUPS: 'invite' | 'open' = 'invite';

export type Locale = 'en' | 'es';

/** A path inside the site, with the GitHub Pages base path in front. */
export function sitePath(path = ''): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
}

export const homePath = (locale: Locale): string => sitePath(locale === 'es' ? 'es/' : '');
