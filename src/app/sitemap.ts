import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { siteConfig } from '@/data/siteConfig';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.url) return [];

  const paths = ['/', '/projects', '/services', '/studio', '/contact'];
  return [
    ...paths.map((path) => ({ url: new URL(path, siteConfig.url).toString() })),
    ...projects.map((project) => ({
      url: new URL(`/projects/${project.slug}`, siteConfig.url).toString(),
    })),
  ];
}