import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { z } from 'zod';

const dir = (name: string) => path.join(process.cwd(), 'content', name);

/* ---------- schemas: a bad edit fails the build with the file name ---------- */
const Settings = z.object({
  name: z.string(), title: z.string(), location: z.string(), timezone: z.string(),
  url: z.string().url(), description: z.string(), email: z.string().email(), whatsappUrl: z.string().url(),
  availability: z.string(), availabilityNote: z.string(), experienceYears: z.string(), heroIntro: z.string(),
  cvFile: z.string(), portrait: z.string(),
  socials: z.array(z.object({ label: z.string(), href: z.string().url(), handle: z.string() })),
  nav: z.array(z.object({ label: z.string(), href: z.string() })),
});
const Status = z.enum(['draft', 'published']);
const Project = z.object({
  title: z.string(), url: z.string().url(), category: z.string(), location: z.string().optional(),
  summary: z.string().optional(), role: z.string().optional(), year: z.string().optional(),
  stack: z.array(z.string()).optional(), featured: z.boolean().default(false), order: z.number().default(99),
  status: Status, desktopImage: z.string().optional(), mobileImage: z.string().optional(),
});
const Article = z.object({
  title: z.string(), category: z.string(), excerpt: z.string(), publishedAt: z.string(),
  featured: z.boolean().default(false), status: Status, sample: z.boolean().default(false), cover: z.string().optional(),
});
const Experience = z.object({
  company: z.string(), position: z.string(), type: z.string(), start: z.string(), end: z.string().default(''), order: z.number().default(99),
});

export type Settings = z.infer<typeof Settings>;
export type Project = z.infer<typeof Project> & { slug: string; body: string };
export type Article = z.infer<typeof Article> & { slug: string; body: string };
export type Experience = z.infer<typeof Experience> & { slug: string; body: string };

function readCollection<T extends z.ZodTypeAny>(name: string, schema: T) {
  return fs.readdirSync(dir(name)).filter((f) => f.endsWith('.md')).map((file) => {
    const { data, content } = matter(fs.readFileSync(path.join(dir(name), file), 'utf8'));
    const parsed = schema.safeParse(data);
    if (!parsed.success) throw new Error(`content/${name}/${file}: ${parsed.error.issues.map((i) => i.path.join('.') + ' ' + i.message).join('; ')}`);
    return { ...(parsed.data as Record<string, unknown>), slug: file.replace(/\.md$/, ''), body: content.trim() } as unknown as z.infer<T> & { slug: string; body: string };
  });
}

export function getSettings(): Settings {
  const raw = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', 'settings.json'), 'utf8'));
  const parsed = Settings.safeParse(raw);
  if (!parsed.success) throw new Error('content/settings.json: ' + parsed.error.issues.map((i) => i.path.join('.') + ' ' + i.message).join('; '));
  return parsed.data;
}

/* Drafts are never returned, so they are never rendered, linked or put in the sitemap. */
export const getProjects = (): Project[] =>
  readCollection('projects', Project).filter((p) => p.status === 'published').sort((a, b) => a.order - b.order);
export const getProject = (slug: string) => getProjects().find((p) => p.slug === slug);

export const getArticles = (): Article[] =>
  readCollection('articles', Article).filter((a) => a.status === 'published').sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
export const getArticle = (slug: string) => getArticles().find((a) => a.slug === slug);

export const getExperience = (): Experience[] => readCollection('experience', Experience).sort((a, b) => a.order - b.order);

export { formatMonth, host } from './util';
