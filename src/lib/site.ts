// Central site configuration. The production domain is NOT finalized:
// set PUBLIC_SITE_URL (e.g. https://example.com) at launch to enable
// absolute canonicals, sitemap URLs, RSS links and social URLs.
// Until then nothing emits a fake domain.
export const SITE_URL: string = (import.meta.env.PUBLIC_SITE_URL ?? '').replace(/\/$/, '');
export const SITE_NAME = 'Prompt Saver';
export const absoluteUrl = (path: string): string | undefined =>
  SITE_URL ? `${SITE_URL}${path.startsWith('/') ? path : '/' + path}` : undefined;
// Search-engine verification tokens, supplied at launch via env vars.
export const VERIFICATION = {
  google: import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION ?? '',
  bing: import.meta.env.PUBLIC_BING_SITE_VERIFICATION ?? '',
};
