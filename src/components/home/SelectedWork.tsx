
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getFeaturedProjects } from '@/data/projects';
import SectionLabel from '@/components/ui/SectionLabel';
import Reveal from '@/components/ui/Reveal';

export default function SelectedWork() {
    const featured = getFeaturedProjects().slice(0, 4);

    return (
        <section
            className="py-16 md:py-24 border-t border-[var(--border-subtle)] overflow-hidden"
            aria-labelledby="work-heading"
        >
            <div className="container-wide">

                {/* HEADER */}
                <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 md:mb-16">

                    <div>
                        <Reveal>
                            <SectionLabel>Selected Work</SectionLabel>
                        </Reveal>

                        <Reveal delay={100}>
                            <h2
                                id="work-heading"
                                className="font-[family-name:var(--font-serif)] text-[clamp(3rem,6vw,5.5rem)] leading-[0.88] mt-6 font-normal"
                            >
                                Recent projects
                            </h2>
                        </Reveal>
                    </div>

                    <Reveal delay={200}>
                        <div className="flex items-center gap-5 mt-7 md:mt-0">
                            <span className="hidden sm:block text-[0.625rem] tracking-[0.14em] uppercase text-[var(--color-warm-gray)]">
                                A selection of our work
                            </span>

                            <Link
                                href="/projects"
                                className="editorial-link inline-flex items-center gap-2 text-[0.6875rem] uppercase tracking-[0.08em] text-[var(--color-near-black)]"
                            >
                                View all projects
                                <ArrowUpRight size={13} strokeWidth={1.5} />
                            </Link>
                        </div>
                    </Reveal>
                </div>

                {/* PROJECT 01 - FEATURED */}
                {featured[0] && (
                    <Reveal>
                        <Link
                            href={`/projects/${featured[0].slug}`}
                            className="group block mb-14 md:mb-24"
                        >
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">

                                <div className="lg:col-span-10 lg:col-start-2 relative">

                                    <div className="relative aspect-[16/9] md:aspect-[2.15/1] overflow-hidden bg-[var(--color-cream)] img-zoom">
                                        <Image
                                            src={featured[0].heroImage.src}
                                            alt={featured[0].heroImage.alt}
                                            fill
                                            priority
                                            sizes="(max-width: 1024px) 100vw, 85vw"
                                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                                        />

                                        <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <span className="inline-flex items-center gap-2 text-[var(--color-offwhite)] text-[0.6875rem] uppercase tracking-[0.12em]">
                                                View project
                                                <ArrowUpRight size={14} strokeWidth={1.4} />
                                            </span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-6 items-start">

                                        <div className="md:col-span-7">
                                            <span className="text-[0.625rem] uppercase tracking-[0.14em] text-[var(--color-warm-gray)]">
                                                Featured project
                                            </span>

                                            <h3 className="font-[family-name:var(--font-serif)] text-3xl md:text-5xl font-normal leading-none mt-2 group-hover:text-[var(--color-taupe)] transition-colors duration-300">
                                                {featured[0].title}
                                            </h3>
                                        </div>

                                        <div className="md:col-span-5 md:pt-5 md:text-right">
                                            <div className="text-xs text-[var(--color-taupe)] tracking-wide">
                                                {featured[0].category}
                                                {featured[0].location && `  ·  ${featured[0].location}`}
                                                {featured[0].year && `  ·  ${featured[0].year}`}
                                            </div>

                                            <span className="inline-block mt-4 text-[0.625rem] uppercase tracking-[0.13em] text-[var(--color-near-black)]">
                                                Explore project ↗
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </Reveal>
                )}

                {/* PROJECTS 02 & 03 */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 lg:gap-14 mb-16 md:mb-24">

                    {featured.slice(1, 3).map((project, index) => (
                        <Reveal
                            key={project.slug}
                            delay={index * 120}
                            className={
                                index === 0
                                    ? 'md:col-span-5 md:col-start-1'
                                    : 'md:col-span-6 md:col-start-7 md:pt-20'
                            }
                        >
                            <Link
                                href={`/projects/${project.slug}`}
                                className="group block"
                            >
                                <div className="relative">

                                    <div className={`relative overflow-hidden bg-[var(--color-cream)] img-zoom ${index === 0
                                            ? 'aspect-[4/5]'
                                            : 'aspect-[5/4]'
                                        }`}>
                                        <Image
                                            src={project.heroImage.src}
                                            alt={project.heroImage.alt}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                                        />

                                        <div className="absolute bottom-5 left-5 md:bottom-8 md:left-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <span className="inline-flex items-center gap-2 text-[var(--color-offwhite)] text-[0.6875rem] uppercase tracking-[0.12em]">
                                                View project
                                                <ArrowUpRight size={13} strokeWidth={1.4} />
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-start justify-between mt-5 gap-4">

                                        <div>
                                            <span className="text-[0.625rem] uppercase tracking-[0.13em] text-[var(--color-warm-gray)]">
                                                {project.category}
                                            </span>

                                            <h3 className="font-[family-name:var(--font-serif)] text-3xl md:text-4xl leading-none font-normal mt-2 group-hover:text-[var(--color-taupe)] transition-colors duration-300">
                                                {project.title}
                                            </h3>

                                            <div className="text-xs text-[var(--color-taupe)] mt-3 tracking-wide">
                                                {project.location}
                                                {project.year && `  ·  ${project.year}`}
                                            </div>
                                        </div>

                                        <span className="shrink-0 mt-3 w-9 h-9 rounded-full border border-[var(--border-subtle)] flex items-center justify-center transition-all duration-300 group-hover:bg-[var(--color-near-black)] group-hover:text-white">
                                            <ArrowUpRight size={15} strokeWidth={1.4} />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </Reveal>
                    ))}
                </div>

                {/* PROJECT 04 - WIDE CLOSING COMPOSITION */}
                {featured[3] && (
                    <Reveal>
                        <Link
                            href={`/projects/${featured[3].slug}`}
                            className="group block"
                        >
                            <div className="relative">

                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">

                                    <div className="lg:col-span-9 relative">

                                        <div className="relative aspect-[16/9] md:aspect-[2.3/1] overflow-hidden bg-[var(--color-cream)] img-zoom">
                                            <Image
                                                src={featured[3].heroImage.src}
                                                alt={featured[3].heroImage.alt}
                                                fill
                                                sizes="(max-width: 1024px) 100vw, 75vw"
                                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                                            />

                                            <div className="absolute bottom-5 left-5 md:bottom-8 md:left-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                <span className="inline-flex items-center gap-2 text-[var(--color-offwhite)] text-[0.6875rem] uppercase tracking-[0.12em]">
                                                    View project
                                                    <ArrowUpRight size={13} strokeWidth={1.4} />
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="lg:col-span-3 lg:pl-2">

                                        <span className="text-[0.625rem] uppercase tracking-[0.13em] text-[var(--color-warm-gray)]">
                                            {featured[3].category}
                                        </span>

                                        <h3 className="font-[family-name:var(--font-serif)] text-3xl md:text-4xl leading-[0.98] font-normal mt-3 group-hover:text-[var(--color-taupe)] transition-colors duration-300">
                                            {featured[3].title}
                                        </h3>

                                        <p className="text-xs text-[var(--color-taupe)] mt-4">
                                            {featured[3].location}
                                            {featured[3].year && `  ·  ${featured[3].year}`}
                                        </p>

                                        <div className="mt-7 inline-flex items-center gap-3 text-[0.625rem] uppercase tracking-[0.12em]">
                                            Discover project
                                            <ArrowUpRight
                                                size={14}
                                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </Reveal>
                )}

                {/* FOOTER */}
                <Reveal delay={150}>
                    <div className="mt-16 md:mt-24 pt-6 border-t border-[var(--border-subtle)] flex justify-between items-center">
                        <span className="text-[0.625rem] uppercase tracking-[0.12em] text-[var(--color-warm-gray)]">
                            Architecture · Interior · Design
                        </span>

                        <Link
                            href="/projects"
                            className="editorial-link inline-flex items-center gap-2 text-[0.6875rem] uppercase tracking-[0.08em] text-[var(--color-near-black)]"
                        >
                            Explore portfolio
                            <ArrowUpRight size={13} strokeWidth={1.5} />
                        </Link>
                    </div>
                </Reveal>

            </div>
        </section>
    );
}
