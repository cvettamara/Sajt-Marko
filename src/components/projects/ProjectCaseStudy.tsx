import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { Project, ProjectImage } from '@/types';
import { projects } from '@/data/projects';
import ProjectGallery from '@/components/projects/ProjectGallery';
import Reveal from '@/components/ui/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';

interface ProjectCaseStudyProps {
    project: Project;
}

interface ProjectPhotoProps {
    image: ProjectImage;
    className: string;
    sizes?: string;
    priority?: boolean;
}

function ProjectPhoto({ image, className, sizes = '100vw', priority = false }: ProjectPhotoProps) {
    return (
        <div className={`img-zoom relative overflow-hidden ${className}`}>
            <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={priority}
                sizes={sizes}
                className="object-cover"
            />
        </div>
    );
}

export default function ProjectCaseStudy({ project }: ProjectCaseStudyProps) {
    const currentIndex = projects.findIndex((item) => item.slug === project.slug);
    const nextProject = projects[(currentIndex + 1) % projects.length];
    const pairImages = [
        project.galleryImages[1] ?? project.heroImage,
        project.galleryImages[2] ?? project.galleryImages[0] ?? project.heroImage,
    ];

    return (
        <>
            <section className="relative flex min-h-[620px] h-[82svh] max-h-[980px] items-end overflow-hidden bg-[var(--color-near-black)] text-[var(--color-offwhite)]" aria-label={`${project.title} project hero`}>
                <Image
                    src={project.heroImage.src}
                    alt={project.heroImage.alt}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(17,16,14,0.82)] via-[rgba(17,16,14,0.16)] to-[rgba(17,16,14,0.12)]" />
                <div className="container-wide relative z-10 w-full pb-10 md:pb-16">
                    <Reveal>
                        <Link href="/projects" className="editorial-link inline-flex items-center gap-2 text-xs uppercase text-[var(--color-offwhite)]">
                            <ArrowLeft size={14} />
                            All projects
                        </Link>
                    </Reveal>
                    <Reveal delay={100}>
                        <SectionLabel light>{project.category}</SectionLabel>
                        <h1 className="mt-5 max-w-6xl font-[family-name:var(--font-serif)] text-[clamp(4rem,10vw,10rem)] leading-[0.78] text-[var(--color-offwhite)]">
                            {project.title}
                        </h1>
                    </Reveal>
                </div>
            </section>

            <section className="border-b border-[var(--border-subtle)]" aria-label="Project metadata">
                <div className="container-wide grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)]">
                    {[
                        ['Category', project.category],
                        ['Location', project.location],
                        ['Year', project.year],
                        ['Scope', project.scope],
                    ].filter((item): item is [string, string] => Boolean(item[1])).map(([label, value]) => (
                        <div key={label} className="py-5 md:py-7 md:px-6 first:md:pl-0">
                            <span className="section-label block mb-2">{label}</span>
                            <span className="text-sm leading-relaxed">{value}</span>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-20 md:py-32" aria-labelledby="project-introduction">
                <div className="container-wide grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                    <div className="lg:col-span-4">
                        <Reveal>
                            <SectionLabel>Introduction</SectionLabel>
                            <h2 id="project-introduction" className="mt-6 font-[family-name:var(--font-serif)] text-[clamp(2.75rem,4.5vw,4.5rem)] leading-[0.88]">
                                The brief.
                            </h2>
                        </Reveal>
                    </div>
                    <Reveal delay={100} className="lg:col-span-6 lg:col-start-7">
                        <p className="text-base md:text-lg leading-[1.85] text-[var(--color-taupe)]">
                            {project.description}
                        </p>
                    </Reveal>
                </div>
            </section>

            <section className="container-wide pb-20 md:pb-32" aria-label={`${project.title} full-width photograph`}>
                <Reveal>
                    <ProjectPhoto
                        image={project.galleryImages[0] ?? project.heroImage}
                        className="aspect-[4/3] md:aspect-[16/8]"
                        sizes="100vw"
                    />
                </Reveal>
            </section>

            <section className="py-20 md:py-32 bg-[var(--color-stone)]/40" aria-labelledby="project-concept">
                <div className="container-wide grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                    <div className="lg:col-span-4">
                        <Reveal>
                            <SectionLabel>Design concept</SectionLabel>
                            <h2 id="project-concept" className="mt-6 font-[family-name:var(--font-serif)] text-[clamp(2.75rem,4.5vw,4.5rem)] leading-[0.88]">
                                Material, light, proportion.
                            </h2>
                        </Reveal>
                    </div>
                    <Reveal delay={100} className="lg:col-span-6 lg:col-start-7">
                        <p className="text-base md:text-lg leading-[1.85] text-[var(--color-taupe)]">
                            {project.concept}
                        </p>
                    </Reveal>
                </div>
            </section>

            <section className="py-16 md:py-24" aria-label={`${project.title} image pair`}>
                <div className="container-wide grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-8 items-start">
                    <Reveal className="lg:col-span-7">
                        <ProjectPhoto
                            image={pairImages[0]}
                            className="aspect-[4/3]"
                            sizes="(max-width: 1024px) 100vw, 60vw"
                        />
                    </Reveal>
                    <Reveal delay={120} className="lg:col-span-4 lg:col-start-9 lg:pt-28">
                        <ProjectPhoto
                            image={pairImages[1]}
                            className="aspect-[4/5]"
                            sizes="(max-width: 1024px) 100vw, 34vw"
                        />
                    </Reveal>
                </div>
            </section>

            <section className="py-20 md:py-32 bg-[var(--color-near-black)] text-[var(--color-offwhite)]" aria-labelledby="project-materials">
                <div className="container-wide grid lg:grid-cols-12 gap-10 lg:gap-16">
                    <div className="lg:col-span-4">
                        <Reveal>
                            <SectionLabel light>Materials / approach</SectionLabel>
                            <h2 id="project-materials" className="mt-6 font-[family-name:var(--font-serif)] text-[clamp(2.75rem,4.5vw,4.5rem)] leading-[0.88]">
                                Honest materials. Quiet detail.
                            </h2>
                        </Reveal>
                    </div>
                    <div className="lg:col-span-6 lg:col-start-7">
                        <Reveal delay={100}>
                            <p className="text-sm md:text-base leading-[1.85] text-[var(--color-warm-gray)]">
                                {project.scope}. The palette is selected to support the atmosphere and daily use of the space.
                            </p>
                            <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 border-t border-[rgba(245,240,235,0.18)]">
                                {project.materials.map((material) => (
                                    <li key={material} className="border-b border-[rgba(245,240,235,0.18)] py-4 pr-4 text-sm text-[var(--color-offwhite)]">
                                        {material}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    </div>
                </div>
            </section>

            <section className="py-20 md:py-32" aria-label={`${project.title} image gallery`}>
                <div className="container-wide">
                    <div className="mb-10 md:mb-14 flex items-end justify-between gap-6">
                        <div>
                            <SectionLabel>Image gallery</SectionLabel>
                            <h2 className="mt-5 font-[family-name:var(--font-serif)] text-4xl md:text-6xl leading-none">Further views</h2>
                        </div>
                        <span className="hidden sm:block text-xs text-[var(--color-taupe)]">Select an image to enlarge</span>
                    </div>
                    <ProjectGallery images={project.galleryImages} />
                </div>
            </section>

            <section className="border-t border-[var(--border-subtle)]" aria-label="Next project">
                <Link href={`/projects/${nextProject.slug}`} className="group block">
                    <div className="container-wide grid md:grid-cols-12 gap-8 items-center py-12 md:py-16">
                        <div className="md:col-span-3">
                            <SectionLabel>Next project</SectionLabel>
                            <p className="mt-4 font-[family-name:var(--font-serif)] text-3xl md:text-4xl">{nextProject.title}</p>
                            <span className="editorial-link mt-5 inline-flex items-center gap-2 text-xs uppercase">
                                Continue to project
                                <ArrowUpRight size={14} />
                            </span>
                        </div>
                        <div className="md:col-span-8 md:col-start-5">
                            <ProjectPhoto
                                image={nextProject.heroImage}
                                className="aspect-[16/7]"
                                sizes="(max-width: 768px) 100vw, 66vw"
                            />
                        </div>
                    </div>
                </Link>
            </section>
        </>
    );
}