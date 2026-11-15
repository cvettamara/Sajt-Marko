// ─── Site Configuration ─────────────────────────────────────────────
export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url?: string;
  email?: string;
  phone?: string;
  location?: string;
  address?: BusinessAddress;
  socials: Partial<SocialLinks>;
}

export interface BusinessAddress {
  streetAddress?: string;
  addressLocality?: string;
  addressRegion?: string;
  postalCode?: string;
  addressCountry?: string;
}

export interface SocialLinks {
  instagram: string;
  linkedin: string;
}

// ─── Navigation ─────────────────────────────────────────────────────
export interface NavItem {
  label: string;
  href: string;
}

// ─── Projects ───────────────────────────────────────────────────────
export type ProjectCategory =
  | 'Residential'
  | 'Commercial'
  | 'Hospitality'
  | 'Office'
  | 'Renovation'
  | 'New Construction';

export type ProjectArchiveLayout = 'lead' | 'small' | 'offset' | 'wide' | 'feature';

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  archiveLayout: ProjectArchiveLayout;
  location?: string;
  year?: string;
  scope: string;
  description: string;
  concept: string;
  materials: string[];
  heroImage: ProjectImage;
  galleryImages: ProjectImage[];
  featured: boolean;
}

// ─── Services ───────────────────────────────────────────────────────
export interface Service {
  title: string;
  description: string;
  icon?: string;
}

// ─── Process Steps ──────────────────────────────────────────────────
export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

// ─── Philosophy Principles ──────────────────────────────────────────
export interface PhilosophyPrinciple {
  title: string;
  description: string;
}

// ─── Contact Form ───────────────────────────────────────────────────
export type ProjectType =
  | 'Apartment'
  | 'House / Villa'
  | 'Restaurant'
  | 'Hotel'
  | 'Office'
  | 'Commercial'
  | 'Renovation'
  | 'New Construction'
  | 'Other';

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  projectType: ProjectType | '';
  budget: string;
  location: string;
  message: string;
}

// ─── Client / Project Types ─────────────────────────────────────────
export interface ProjectTypeCategory {
  title: string;
  description: string;
}
