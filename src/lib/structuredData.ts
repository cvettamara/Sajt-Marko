import { siteConfig } from '@/data/siteConfig';

/**
 * Generates JSON-LD structured data for ProfessionalService.
 *
 * PLACEHOLDER: Do NOT insert fake business data.
 * Update with real data when available.
 */
export function generateProfessionalServiceSchema() {
    const schema: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
    };

    if (siteConfig.name) schema.name = siteConfig.name;
    if (siteConfig.description) schema.description = siteConfig.description;
    if (siteConfig.url) schema.url = siteConfig.url;
    if (siteConfig.email) schema.email = siteConfig.email;
    if (siteConfig.phone) schema.telephone = siteConfig.phone;

    const address = Object.fromEntries(
        Object.entries(siteConfig.address ?? {}).filter(([, value]) => value)
    );
    if (Object.keys(address).length) {
        schema.address = { '@type': 'PostalAddress', ...address };
    }

    const sameAs = Object.values(siteConfig.socials).filter((url): url is string => Boolean(url));
    if (sameAs.length) schema.sameAs = sameAs;

    return schema;
}

/**
 * Generates JSON-LD structured data for a portfolio project (CreativeWork).
 */
export function generateProjectSchema(project: {
    title: string;
    description: string;
    slug: string;
    category: string;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: project.title,
        description: project.description,
        ...(siteConfig.url ? { url: new URL(`/projects/${project.slug}`, siteConfig.url).toString() } : {}),
        genre: project.category,
        creator: {
            '@type': 'ProfessionalService',
            name: siteConfig.name,
        },
    };
}
