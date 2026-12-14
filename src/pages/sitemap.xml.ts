import { getCollection } from 'astro:content';
import { SITE_URL } from '../lib/site';
// Custom sitemap: indexable public routes only. Excludes /app/ (private,
// noindex), /contact/ (noindex until a real endpoint exists) and 404.
// URLs are relative until PUBLIC_SITE_URL is set at domain launch;
// search engines require absolute URLs, so submit only after launch.
export async function GET() {
  const templates = (await getCollection('templates')).map(e => e.data).filter(t => !t.draft);
  const blog = (await getCollection('blog')).map(e => e.data).filter(a => !a.draft);
  const help = (await getCollection('help')).map(e => e.data).filter(h => !h.draft);
  const routes: { loc: string; lastmod?: string }[] = [
    { loc: '/' }, { loc: '/features/' }, { loc: '/about/' },
    { loc: '/privacy-policy/' }, { loc: '/terms/' },
    { loc: '/templates/' }, { loc: '/blog/' }, { loc: '/help/' },
    ...['coding', 'seo', 'marketing', 'writing', 'business', 'education']
      .map(c => ({ loc: `/templates/${c}/` })),
    ...templates.map(t => ({ loc: `/templates/${t.category}/${t.slug}/`, lastmod: t.updatedAt })),
    ...blog.map(a => ({ loc: `/blog/${a.slug}/`, lastmod: a.updatedAt })),
    ...help.map(h => ({ loc: `/help/${h.slug}/`, lastmod: h.updatedAt })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    routes.map(r => `  <url><loc>${SITE_URL}${r.loc}</loc>${r.lastmod ? `<lastmod>${r.lastmod}</lastmod>` : ''}</url>`).join('\n') +
    `\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
