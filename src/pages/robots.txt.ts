import { SITE_URL, INDEXING_ENABLED } from '../lib/site';
// AI crawler policy (documented in docs/seo/AI-CRAWLER-POLICY.md):
// allow search/retrieval crawlers that cite sources; disallow known
// model-training crawlers. Private app and draft contact stay out.
export function GET() {
  if (!INDEXING_ENABLED) {
    // Preview/staging/local: nothing indexable, no sitemap exposure.
    return new Response('User-agent: *\nDisallow: /\n', { headers: { 'Content-Type': 'text/plain' } });
  }
  const lines = [
    'User-agent: *',
    'Allow: /',
    '',
    '# AI search / retrieval crawlers: allowed (they cite sources)',
    ...['OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Claude-SearchBot', 'Claude-User']
      .flatMap(bot => [`User-agent: ${bot}`, 'Allow: /', '']),
    '# AI training crawlers: disallowed',
    ...['GPTBot', 'CCBot', 'Google-Extended', 'anthropic-ai', 'ClaudeBot', 'Bytespider', 'meta-externalagent']
      .flatMap(bot => [`User-agent: ${bot}`, 'Disallow: /', '']),
    ...(SITE_URL ? [`Sitemap: ${SITE_URL}/sitemap.xml`] : ['# Sitemap line is added automatically once PUBLIC_SITE_URL is set']),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain' } });
}
