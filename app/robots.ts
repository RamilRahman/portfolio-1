import type { MetadataRoute } from 'next';
import { getSettings } from '@/lib/content';
export default function robots(): MetadataRoute.Robots {
  const { url } = getSettings();
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/__forms.html'] }], sitemap: `${url}/sitemap.xml`, host: url };
}
