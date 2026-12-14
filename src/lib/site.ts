// Central site + deployment configuration. The production domain is NOT
// finalized. Indexing requires ALL of: DEPLOYMENT_ENV=production,
// PUBLIC_ENABLE_INDEXING=true and PUBLIC_SITE_URL set. Local/preview/
// staging builds are noindex by default, even if vars are inherited
// inconsistently (env name must explicitly say production).
export const SITE_URL: string = (import.meta.env.PUBLIC_SITE_URL ?? '').replace(/\/$/, '');
export const APP_URL: string = (import.meta.env.PUBLIC_APP_URL ?? '').replace(/\/$/, '');
export const DEPLOYMENT_ENV: string = import.meta.env.DEPLOYMENT_ENV ?? 'development';
export const INDEXING_ENABLED: boolean =
  DEPLOYMENT_ENV === 'production' &&
  import.meta.env.PUBLIC_ENABLE_INDEXING === 'true' &&
  SITE_URL.startsWith('https://');
export const SITE_NAME = 'Prompt Saver';
export const absoluteUrl = (path: string): string | undefined =>
  SITE_URL ? `${SITE_URL}${path.startsWith('/') ? path : '/' + path}` : undefined;
// Save-to-library destination: separate app origin in production,
// same-origin /app/ in local development.
export const appTemplateUrl = (id: string): string =>
  `${APP_URL || ''}/app/?template=${encodeURIComponent(id)}`;
export const VERIFICATION = {
  google: import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION ?? '',
  bing: import.meta.env.PUBLIC_BING_SITE_VERIFICATION ?? '',
};
// Contact configuration: empty until the owner supplies real addresses.
export const CONTACT = { support: '', privacy: '', corrections: '', security: '' };
