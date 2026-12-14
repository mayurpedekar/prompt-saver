// Monetization configuration — everything disabled by default, fail-closed.
// Activation requires production env + https origins + explicit enable +
// valid ID + consent management; ads additionally require separate
// public/private origins. No IDs are hardcoded or fabricated.
const env: Record<string, string | undefined> = import.meta.env ?? {};
export const GA_ID: string = env.PUBLIC_GA_MEASUREMENT_ID ?? '';
export const ADSENSE_ID: string = env.PUBLIC_ADSENSE_PUBLISHER_ID ?? '';
export const validGaId = (id: string) => /^G-[A-Z0-9]{6,}$/.test(id);
export const validAdsenseId = (id: string) => /^ca-pub-\d{10,}$/.test(id);
const prod = env.DEPLOYMENT_ENV === 'production';
const https = (u: string) => u.startsWith('https://');
export const CONSENT_ENABLED = env.PUBLIC_ENABLE_CONSENT_MANAGEMENT === 'true';
export const ANALYTICS_ACTIVE =
  prod && env.PUBLIC_ENABLE_ANALYTICS === 'true' && https(env.PUBLIC_SITE_URL ?? '') &&
  validGaId(GA_ID) && CONSENT_ENABLED;
export const ORIGINS_SEPARATED =
  https(env.PUBLIC_SITE_URL ?? '') && https(env.PUBLIC_APP_URL ?? '') &&
  env.PUBLIC_SITE_URL !== env.PUBLIC_APP_URL;
export const ADSENSE_ACTIVE =
  prod && env.PUBLIC_ENABLE_ADSENSE === 'true' && validAdsenseId(ADSENSE_ID) &&
  CONSENT_ENABLED && ORIGINS_SEPARATED;
export const ADSENSE_VERIFICATION =
  prod && env.PUBLIC_ENABLE_ADSENSE_VERIFICATION === 'true' && validAdsenseId(ADSENSE_ID);
// Consent Mode v2 conservative defaults; basic implementation: no tags
// load before consent. Consent Mode complements, never replaces, a CMP.
export const CONSENT_DEFAULTS = {
  analytics_storage: 'denied', ad_storage: 'denied',
  ad_user_data: 'denied', ad_personalization: 'denied',
} as const;
// Page-level ad eligibility: content pages only, never app/help/legal/home.
export function adEligible(pathname: string): boolean {
  if (!ADSENSE_ACTIVE) return false;
  return pathname === '/templates/' || pathname === '/blog/' ||
    pathname.startsWith('/templates/') || pathname.startsWith('/blog/');
}
