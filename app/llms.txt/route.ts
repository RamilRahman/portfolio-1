import { getArticles, getProjects, getSettings } from '@/lib/content';
export const dynamic = 'force-static';

// llms.txt: a short Markdown map of the site for AI tools. Generated from published content only.
export function GET() {
  const s = getSettings();
  const lines = [
    `# ${s.name}`, '', `> ${s.title} from ${s.location}. ${s.description}`, '',
    '## Pages', '',
    `- [Home](${s.url}/): introduction, selected work, capabilities`,
    `- [Work](${s.url}/work): published projects`,
    `- [About](${s.url}/about): background, experience, skills`,
    `- [Writing](${s.url}/writing): articles`,
    `- [Contact](${s.url}/contact): contact form, WhatsApp, social profiles`, '',
    '## Projects', '',
    ...getProjects().map((p) => `- [${p.title}](${s.url}/work/${p.slug}): ${p.summary ?? p.category}`), '',
    ...(getArticles().length ? ['## Articles', '', ...getArticles().map((a) => `- [${a.title}](${s.url}/writing/${a.slug}): ${a.excerpt}`), ''] : []),
    '## Contact', '', `- Email: ${s.email}`, `- WhatsApp: ${s.whatsappUrl}`, ...s.socials.map((x) => `- ${x.label}: ${x.href}`), '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
