import type { MetadataRoute } from 'next';

const robots = (): MetadataRoute.Robots => ({
  rules: [
    {
      userAgent: 'dotbot',
      disallow: ['/'],
    },
    {
      userAgent: 'GPTBot',
      disallow: ['/'],
    },
    {
      userAgent: 'Google-Extended',
      disallow: ['/'],
    },
    {
      userAgent: '*',
      allow: ['/'],
      disallow: ['/admin/', '/graphql'],
    },
  ],
  sitemap: `${process.env.NEXT_PUBLIC_SITE_URL}/sitemap.xml`,
});

export default robots;
