import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://sproutsly.com';
  const currentDate = new Date().toISOString();

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/support`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/status`,
      lastModified: currentDate,
      changeFrequency: 'daily' as const,
      priority: 0.4,
    },
  ];

  // Legal pages
  const legalPages = [
    'privacy',
    'terms',
    'cookies',
    'acceptable-use',
  ].map((page) => ({
    url: `${baseUrl}/legal/${page}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.3,
  }));

  // Product pages (public facing)
  const productPages = [
    'missions',
    'game-hub', 
    'typewriter',
    'playground',
  ].map((page) => ({
    url: `${baseUrl}/${page}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [...staticPages, ...legalPages, ...productPages];
}
