import type { Project } from '@/types';

/**
 * ─── PROJECT DATA ────────────────────────────────────────────────────
 *
 * PLACEHOLDER: All project data below is temporary.
 * Replace with real projects, descriptions, and images.
 *
 * Images currently use placeholder paths.
 * Replace `heroImage.src` and `galleryImages[].src` with real image paths
 * placed in /public/images/projects/.
 * TODO before launch: verify every alt description against the real project photograph.
 */
export const projects: Project[] = [
    {
        slug: 'urban-residence',
        title: 'Urban Residence',
        category: 'Residential',
        location: 'Skopje',
        year: '2025',
        archiveLayout: 'lead',
        scope: 'Full interior design — 180 m²',
        description:
            'A contemporary residential interior that brings warmth and restraint together. Open living spaces connect with private retreats through a considered palette of natural materials.',
        concept:
            'The concept centers on the dialogue between light and material. Raw concrete, warm oak, and soft textiles define spatial zones without physical barriers.',
        materials: ['Oak flooring', 'Micro-cement walls', 'Natural stone', 'Brass details', 'Linen textiles'],
        heroImage: {
            src: '/images/projects/placeholder_1.png',
            alt: 'Urban Residence — living space with natural materials',
            width: 1600,
            height: 1067,
        },
        galleryImages: [
            { src: '/images/projects/placeholder_1b.png', alt: 'Kitchen detail', width: 1200, height: 800 },
            { src: '/images/projects/placeholder_1c.png', alt: 'Bedroom view', width: 1200, height: 800 },
            { src: '/images/projects/placeholder_1d.png', alt: 'Bathroom design', width: 1200, height: 800 },
        ],
        featured: true,
    },
    {
        slug: 'urban-office',
        title: 'Urban Office',
        category: 'Office',
        location: 'Skopje',
        year: '2024',
        archiveLayout: 'small',
        scope: 'Office interior — 320 m²',
        description:
            'A professional workspace that balances productivity with calm. Material choices and spatial planning create an environment that supports focused work and collaboration.',
        concept:
            'Dark metal, warm wood, and strategic lighting establish a professional yet inviting atmosphere across open and enclosed work zones.',
        materials: ['Dark-stained oak', 'Blackened steel', 'Acoustic panels', 'Terrazzo', 'Leather'],
        heroImage: {
            src: '/images/projects/placeholder_2.png',
            alt: 'Urban Office — open workspace',
            width: 1600,
            height: 1067,
        },
        galleryImages: [
            { src: '/images/projects/placeholder_2b.png', alt: 'Meeting room', width: 1200, height: 800 },
            { src: '/images/projects/placeholder_2c.png', alt: 'Reception area', width: 1200, height: 800 },
        ],
        featured: true,
    },
    {
        slug: 'boutique-hotel-lobby',
        title: 'Boutique Hotel Lobby',
        category: 'Hospitality',
        location: 'Ohrid',
        year: '2025',
        archiveLayout: 'offset',
        scope: 'Lobby and lounge design — 240 m²',
        description:
            'A hotel lobby designed to feel like an extension of the city it belongs to. Robust materials meet refined detailing to welcome guests into a space of quiet sophistication.',
        concept:
            'Drawing from the architecture of the surrounding neighborhood, the design uses local stone, patinated metals, and indirect lighting to create an arrival experience.',
        materials: ['Natural stone flooring', 'Patinated brass', 'Walnut paneling', 'Custom lighting', 'Velvet upholstery'],
        heroImage: {
            src: '/images/projects/placeholder_3.png',
            alt: 'Boutique Hotel Lobby — reception and lounge',
            width: 1600,
            height: 1067,
        },
        galleryImages: [
            { src: '/images/projects/placeholder_3b.png', alt: 'Lounge seating', width: 1200, height: 800 },
            { src: '/images/projects/placeholder_3c.png', alt: 'Lighting detail', width: 1200, height: 800 },
        ],
        featured: true,
    },
    {
        slug: 'apartment-renovation',
        title: 'Apartment Renovation',
        category: 'Renovation',
        location: 'Skopje',
        year: '2024',
        archiveLayout: 'wide',
        scope: 'Complete renovation — 95 m²',
        description:
            'A compact apartment transformed through careful spatial reorganization. Every square meter serves a purpose, with built-in solutions that maximize both storage and openness.',
        concept:
            'Stripping back to the essential structure and rebuilding with a monolithic material approach — a single wood tone, integrated millwork, and hidden services.',
        materials: ['White oak millwork', 'Micro-cement', 'Integrated LED lighting', 'Ceramic tiles', 'Steel accents'],
        heroImage: {
            src: '/images/projects/placeholder_4.png',
            alt: 'Apartment Renovation — open living area',
            width: 1600,
            height: 1067,
        },
        galleryImages: [
            { src: '/images/projects/placeholder_4b.png', alt: 'Kitchen integration', width: 1200, height: 800 },
            { src: '/images/projects/placeholder_4c.png', alt: 'Bedroom storage', width: 1200, height: 800 },
        ],
        featured: true,
    },
    {
        slug: 'restaurant-interior',
        title: 'Restaurant Interior',
        category: 'Commercial',
        location: 'Bitola',
        year: '2025',
        archiveLayout: 'small',
        scope: 'Restaurant interior — 150 m²',
        description:
            'A dining environment designed around the experience of a meal. Material warmth, intimate lighting, and spatial layering define distinct atmospheres within a single volume.',
        concept:
            'The design creates a journey from the vibrant energy of the bar to the quiet intimacy of the dining room through material transitions and light control.',
        materials: ['Reclaimed wood', 'Blackened steel', 'Handmade ceramic tiles', 'Rope details', 'Concrete bar top'],
        heroImage: {
            src: '/images/projects/placeholder_5.png',
            alt: 'Restaurant Interior — dining area',
            width: 1600,
            height: 1067,
        },
        galleryImages: [
            { src: '/images/projects/placeholder_5b.png', alt: 'Bar area', width: 1200, height: 800 },
            { src: '/images/projects/placeholder_5c.png', alt: 'Material detail', width: 1200, height: 800 },
        ],
        featured: true,
    },
    {
        slug: 'private-villa',
        title: 'Private Villa',
        category: 'New Construction',
        location: 'Ohrid',
        year: '2026',
        archiveLayout: 'feature',
        scope: 'Full interior design — 450 m²',
        description:
            'A spacious villa interior where architecture and landscape connect through floor-to-ceiling openings. Natural materials create continuity between inside and outside.',
        concept:
            'Extending the exterior materiality inward — stone, timber, and raw plaster define interior volumes that mirror the terrain and climate of the site.',
        materials: ['Travertine', 'Exposed timber beams', 'Raw plaster walls', 'Bronze hardware', 'Natural fiber rugs'],
        heroImage: {
            src: '/images/projects/placeholder_6.png',
            alt: 'Private Villa — main living area',
            width: 1600,
            height: 1067,
        },
        galleryImages: [
            { src: '/images/projects/placeholder_6b.png', alt: 'Master suite', width: 1200, height: 800 },
            { src: '/images/projects/placeholder_6c.png', alt: 'Outdoor connection', width: 1200, height: 800 },
        ],
        featured: false,
    },
];

export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
    return projects.filter((p) => p.featured);
}

export function getProjectSlugs(): string[] {
    return projects.map((p) => p.slug);
}
