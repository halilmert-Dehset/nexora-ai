import { MetadataRoute } from 'next';
import { ALL_PSEO_PAGES } from '@/lib/pseo/wave1Data';
import { ALL_GUIDES } from '@/lib/guides';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://nexora-ai-eosin-three.vercel.app';

  // 8 Core Primary Tools
  const coreToolRoutes = [
    '/tools/word-counter',
    '/tools/case-converter',
    '/tools/qr-code-generator',
    '/tools/password-generator',
    '/tools/ai-prompt-enhancer',
    '/tools/crypto-profit-calculator',
    '/tools/youtube-seo-tags',
    '/tools/text-summarizer',
  ];

  const toolsSitemap = coreToolRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  // Programmatic SEO Pages (Wave 1: 6 High-Quality Specialized Tools)
  const pseoSitemap = ALL_PSEO_PAGES.map((page) => ({
    url: page.canonicalUrl,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  // Editorial Guides & Playbooks
  const guidesSitemap = ALL_GUIDES.map((guide) => ({
    url: `${baseUrl}/guides/${guide.slug}`,
    lastModified: new Date(guide.updatedDate),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    ...toolsSitemap,
    ...pseoSitemap,
    {
      url: `${baseUrl}/guides`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    ...guidesSitemap,
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];
}
