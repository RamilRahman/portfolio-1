import type { MetadataRoute } from 'next';
import { getArticles, getProjects, getSettings } from '@/lib/content';
export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = getSettings();
  const pages = ['', '/work', '/about', '/writing', '/contact'].map((p) => ({ url: url + p }));
  return [...pages, ...getProjects().map((p) => ({ url: `${url}/work/${p.slug}` })), ...getArticles().map((a) => ({ url: `${url}/writing/${a.slug}` }))];
}
