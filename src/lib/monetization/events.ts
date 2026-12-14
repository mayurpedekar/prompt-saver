// Public analytics event registry. Allowlisted names + parameters only;
// anything else (search queries, prompt text, variable values, PII) is
// dropped. No-op when analytics is inactive. CTA events measure public
// clicks, not confirmed private saves/installs.
import { ANALYTICS_ACTIVE } from './config.ts';
export const EVENTS = ['open_app', 'template_view', 'template_copy',
  'template_save_intent', 'template_category_select', 'template_search_used',
  'blog_article_view', 'help_article_view'] as const;
export type PublicEvent = typeof EVENTS[number];
const PARAMS = new Set(['template_id', 'template_category', 'article_slug',
  'cta_location', 'content_type']);
export function sanitizeParams(params: Record<string, unknown>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(params))
    if (PARAMS.has(k) && typeof v === 'string' && v.length <= 100) out[k] = v;
  return out;
}
export function track(event: PublicEvent, params: Record<string, unknown> = {}): void {
  if (!ANALYTICS_ACTIVE || !EVENTS.includes(event)) return;
  const g = (globalThis as { gtag?: (...a: unknown[]) => void }).gtag;
  try { g?.('event', event, sanitizeParams(params)); } catch { /* never block UX */ }
}
