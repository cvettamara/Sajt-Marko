'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project, ProjectCategory, ProjectArchiveLayout } from '@/types';

interface ProjectArchiveProps {
    projects: Project[];
}

const categories: Array<'All' | ProjectCategory> = [
    'All',
    'Residential',
    'Commercial',
    'Hospitality',
    'Office',
    'Renovation',
    'New Construction',
];

const layoutClasses: Record<ProjectArchiveLayout, string> = {
    lead: 'lg:col-span-10 lg:col-start-2',
    small: 'lg:col-span-5',
    offset: 'lg:col-span-5 lg:col-start-8 lg:pt-28',
    wide: 'lg:col-span-12',
    feature: 'lg:col-span-7 lg:col-start-6 lg:pt-10',
};

const imageRatios: Record<ProjectArchiveLayout, string> = {
    lead: 'aspect-[4/3] md:aspect-[16/9]',
    small: 'aspect-[4/3]',
    offset: 'aspect-[4/5] md:aspect-[5/6]',
    wide: 'aspect-[4/3] md:aspect-[16/8]',
    feature: 'aspect-[4/3] md:aspect-[5/4]',
};

export default function ProjectArchive({ projects }: ProjectArchiveProps) {
    const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
    const visibleProjects = activeCategory === 'All'
        ? projects
        : projects.filter((project) => project.category === activeCategory);

    return (
        <div className="container-wide">
            <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-[var(--border-subtle)] pb-2">
                <div className="flex items-center gap-x-6 md:gap-x-8 overflow-x-auto no-scrollbar scroll-smooth py-1" role="group" aria-label="Filter projects by category">
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setActiveCategory(category)}
                            aria-pressed={activeCategory === category}
                            className={`archive-filter relative whitespace-nowrap pb-3 text-[0.6875rem] uppercase tracking-[0.14em] font-medium transition-colors duration-300 ${
                                activeCategory === category
                                    ? 'text-[var(--color-near-black)]'
                                    : 'text-[var(--color-taupe)] hover:text-[var(--color-near-black)]'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
                <p className="pb-3 text-xs tracking-[0.08em] uppercase text-[var(--color-taupe)] shrink-0" aria-live="polite">
                    {String(visibleProjects.length).padStart(2, '0')} projects
                </p>
            </div>

            {visibleProjects.length > 0 ? (
                <div key={activeCategory} className="project-archive-grid grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-16 md:gap-y-24">
                    {visibleProjects.map((project, index) => (
                        <Link
                            key={project.slug}
                            href={`/projects/${project.slug}`}
                            className={`group block ${layoutClasses[project.archiveLayout]}`}
                            aria-label={[project.title, project.category, project.location, project.year].filter(Boolean).join(', ')}
                        >
                            <div className={`img-zoom relative overflow-hidden ${imageRatios[project.archiveLayout]}`}>
                                <Image
                                    src={project.heroImage.src}
                                    alt={project.heroImage.alt}
                                    fill
                                    priority={index < 2}
                                    sizes={project.archiveLayout === 'wide' || project.archiveLayout === 'lead'
                                        ? '(max-width: 1024px) 100vw, 88vw'
                                        : '(max-width: 1024px) 100vw, 55vw'}
                                    className="object-cover"
                                />
                                <span className="absolute right-5 top-5 translate-y-2 text-[var(--color-offwhite)] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                                    <ArrowUpRight size={24} strokeWidth={1.25} />
                                </span>
                            </div>

                            <div className="mt-5 flex items-start justify-between gap-6 transition-transform duration-500 group-hover:-translate-y-1">
                                <div>
                                    <h2 className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl leading-none">
                                        {project.title}
                                    </h2>
                                    {project.location && <p className="mt-2 text-sm text-[var(--color-taupe)]">{project.location}</p>}
                                </div>
                                <div className="flex shrink-0 flex-col items-end gap-2 pt-1 text-right">
                                    <span className="section-label">{project.category}</span>
                                    {project.year && <span className="text-xs text-[var(--color-taupe)]">{project.year}</span>}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <p className="py-20 font-[family-name:var(--font-serif)] text-3xl text-[var(--color-taupe)]">
                    More work in this category will be added soon.
                </p>
            )}
        </div>
    );
}