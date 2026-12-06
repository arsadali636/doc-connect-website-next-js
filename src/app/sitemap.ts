import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const routes = [
    { url: '/', priority: 1.0, changeFrequency: 'weekly' as const },
    { url: '/about', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/features', priority: 0.9, changeFrequency: 'weekly' as const },
    { url: '/for-doctors', priority: 0.9, changeFrequency: 'monthly' as const },
    { url: '/for-hospitals', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/jobs', priority: 0.9, changeFrequency: 'daily' as const },
    { url: '/contact', priority: 0.7, changeFrequency: 'yearly' as const },
    { url: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly' as const },
    { url: '/terms-and-conditions', priority: 0.3, changeFrequency: 'yearly' as const },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.url}`,
    lastModified: '2026-11-24',
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
