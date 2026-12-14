import { getCollection } from 'astro:content';
import { SITE_URL, SITE_NAME } from '../lib/site';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export async function GET() {
  const blog = (await getCollection('blog')).map(e => e.data).filter(a => !a.draft)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const items = blog.map(a => `    <item>
      <title>${esc(a.title)}</title>
      <link>${SITE_URL}/blog/${a.slug}/</link>
      <guid isPermaLink="${SITE_URL ? 'true' : 'false'}">${SITE_URL}/blog/${a.slug}/</guid>
      <description>${esc(a.description)}</description>
      <pubDate>${new Date(a.publishedAt + 'T00:00:00Z').toUTCString()}</pubDate>
      <category>${esc(a.category)}</category>
    </item>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
    <title>${SITE_NAME} Blog</title>
    <link>${SITE_URL}/blog/</link>
    <description>Practical guides to saving, organizing and reusing AI prompts.</description>
    <language>en-us</language>
${items}
  </channel></rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml' } });
}
