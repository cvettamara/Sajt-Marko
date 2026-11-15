import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/types';

interface ProjectCardProps {
    project: Project;
    priority?: boolean;
    size?: 'large' | 'medium';
}

export default function ProjectCard({ project, priority = false, size = 'medium' }: ProjectCardProps) {
    return (
        <Link
            href={`/projects/${project.slug}`}
            className="group block"
            aria-label={`View project: ${project.title}`}
        >
            <div className="img-zoom mb-4 md:mb-6">
                <div className={`relative ${size === 'large' ? 'aspect-[4/3]' : 'aspect-[3/2]'} overflow-hidden`}>
                    <Image
                        src={project.heroImage.src}
                        alt={project.heroImage.alt}
                        fill
                        className="object-cover"
                        priority={priority}
                        sizes={
                            size === 'large'
                                ? '(max-width: 768px) 100vw, 66vw'
                                : '(max-width: 768px) 100vw, 33vw'
                        }
                    />
                </div>
            </div>

            <div className="flex items-center gap-3 mb-2">
                <span className="section-label">{project.category}</span>
                {project.year && <span className="text-[var(--color-warm-gray)] text-xs">{project.year}</span>}
            </div>

            <div className="flex items-start justify-between gap-4">
                <h3 className="font-[family-name:var(--font-serif)] text-xl md:text-2xl group-hover:text-[var(--color-taupe)] transition-colors duration-300">
                    {project.title}
                </h3>
                <ArrowUpRight
                    size={16}
                    className="flex-shrink-0 mt-1 text-[var(--color-warm-gray)] group-hover:text-[var(--color-near-black)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
            </div>

            {project.location && <p className="text-sm text-[var(--color-taupe)] mt-1">{project.location}</p>}
        </Link>
    );
}
