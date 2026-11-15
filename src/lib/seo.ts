import type { Metadata } from 'next';
import { siteConfig } from '@/data/siteConfig';

interface PageSeo {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
}

export function createPageMetadata({ title, description, path, type = 'website' }: PageSeo): Metadata {
  const url = siteConfig.url ? new URL(path, siteConfig.url).toString() : undefined;

  return {
    title,
    description,
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: {
      type,
      title: `${title} | ${siteConfig.name}`,
      description,
      siteName: siteConfig.name,
      ...(url ? { url } : {}),
    },
    twitter: {
      card: 'summary',
      title: `${title} | ${siteConfig.name}`,
      description,
    },
  };
}