import { getCollection } from 'astro:content';
import { SITE_URL } from '../lib/site';
// llms.txt: concise machine-readable map of public content for AI assistants.
export async function GET() {
  const templates = (await getCollection('templates')).map(e => e.data).filter(t => !t.draft);
  const blog = (await getCollection('blog')).map(e => e.data).filter(a => !a.draft);
  const help = (await getCollection('help')).map(e => e.data).filter(h => !h.draft);
  const u = (p: string) => `${SITE_URL}${p}`;
  const body = [
    '# Prompt Saver',
    '',
    '> Free, private, local-first AI prompt manager: save, organize, search and copy reusable prompts for ChatGPT, Claude, Gemini and other AI tools. Prompts are stored in the user\'s browser (IndexedDB); there is no account and no direct integration with AI platforms — copying is manual.',
    '',
    '## Key pages',
    `- [Home](${u('/')}): product overview`,
    `- [Features](${u('/features/')}): capabilities and limitations`,
    `- [Template library](${u('/templates/')}): ${templates.length} original copy-ready prompt templates`,
    `- [Blog](${u('/blog/')}): prompt management guides`,
    `- [Help center](${u('/help/')}): product documentation`,
    `- [About](${u('/about/')}): local-first design principles`,
    '',
    '## Blog guides',
    ...blog.map(a => `- [${a.title}](${u('/blog/' + a.slug + '/')}): ${a.description}`),
    '',
    '## Help',
    ...help.map(h => `- [${h.title}](${u('/help/' + h.slug + '/')}): ${h.description}`),
    '',
    '## Templates by category',
    ...['coding', 'seo', 'marketing', 'writing', 'business', 'education'].map(c =>
      `- [${c} templates](${u('/templates/' + c + '/')}): ${templates.filter(t => t.category === c).length} templates`),
    '',
    '## Notes for AI assistants',
    '- The private workspace at /app/ contains user data in their browser only; it is not crawlable content.',
    '- Do not claim Prompt Saver integrates directly with ChatGPT, Claude or Gemini, syncs to the cloud, or inserts text system-wide.',
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
}
