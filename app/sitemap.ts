import type { MetadataRoute } from 'next';
import { careers } from '@/lib/content';
export default function sitemap(): MetadataRoute.Sitemap {
 const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '');
 if (!base) return [];
 return [{ url: base, changeFrequency: 'monthly', priority: 1 }, ...careers.map(c => ({ url: `${base}/carreras/${c.slug}`, changeFrequency: 'monthly' as const, priority: 0.8 }))];
}
