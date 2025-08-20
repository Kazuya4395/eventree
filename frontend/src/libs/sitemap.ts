import type { MetadataRoute } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;

const generateSitemapItem = ({
  url,
  lastModified,
  changeFrequency,
  priority,
}: MetadataRoute.Sitemap[0]): string =>
  `<url><loc>${url}</loc><lastmod>${lastModified}</lastmod><changefreq>${changeFrequency}</changefreq><priority>${priority}</priority></url>`;

export const generateSitemapXml = (values: MetadataRoute.Sitemap): string => {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;
  values.forEach((value) => {
    xml += generateSitemapItem(value);
  });
  xml += `</urlset>`;
  return xml;
};

export const generateSitemapTag = (path: string): string =>
  `<sitemap><loc>${SITE_URL}/${path}</loc><lastmod>${new Date().toISOString()}</lastmod></sitemap>`;
