import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import Reveal from '@/components/ui/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = createPageMetadata({
    title: 'Studio & Design Approach',
    description: 'Discover the interior architecture practice, design principles, and approach behind the portfolio.',
    path: '/studio',
});

export default function StudioPage() {
    return (
        <main className="bg-[var(--bg-primary)] text-[var(--color-near-black)]">
            {/* HERO */}
            <section className="page-intro">
                <div className="container-wide">
                    <div className="grid grid-cols-1 items-end lg:grid-cols-12 gap-8 lg:gap-12">
                        <div className="lg:col-span-8">
                            <Reveal delay={100}>
                                <span className="section-label block mb-4">Studio</span>
                                <h1 className="font-[family-name:var(--font-serif)] font-normal tracking-[-0.035em] text-[clamp(3.5rem,7vw,7rem)] leading-[0.94] text-[var(--color-near-black)]">
                                    Design rooted in purpose,
                                    <span className="block font-normal italic text-[var(--color-taupe)]">
                                        refined through craft.
                                    </span>
                                </h1>
                            </Reveal>
                        </div>

                        <Reveal delay={200} className="lg:col-span-4 lg:col-start-9">
                            <p className="text-base md:text-lg leading-relaxed text-[var(--color-taupe)]">
                                A design practice dedicated to creating interiors that serve the people who live and work within them — with honesty, restraint, and attention to detail.
                            </p>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* IMAGE + ABOUT */}
            <section className="py-16 md:py-24 border-t border-[var(--border-subtle)]">
                <div className="container-wide">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                        <div className="lg:col-span-7">
                            <Reveal>
                                <div className="img-zoom relative aspect-[16/11] overflow-hidden bg-[var(--color-cream)]">
                                    <Image
                                        src="/images/studio.png"
                                        alt="Open-plan living room and kitchen with pale wood cabinetry and full-height windows"
                                        fill
                                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                                        priority
                                        sizes="(max-width: 1024px) 100vw, 58vw"
                                    />
                                </div>
                            </Reveal>
                        </div>

                        <div className="lg:col-span-5 flex flex-col justify-center">
                            <Reveal delay={100}>
                                <SectionLabel>The Practice</SectionLabel>
                                <h2 className="font-[family-name:var(--font-serif)] text-3xl md:text-4xl mt-3 mb-6 font-normal leading-[1.08] tracking-[-0.025em]">
                                    Spaces shaped by context, not convention.
                                </h2>
                            </Reveal>
                            <Reveal delay={200}>
                                <p className="text-[var(--color-taupe)] text-sm md:text-base leading-relaxed mb-6">
                                    The studio approaches each project as a unique architectural challenge — shaped by its site, its natural light, and the aspirations of the people who inhabit it. There are no generic formulas. Every solution is conceived from the ground up.
                                </p>
                            </Reveal>
                            <Reveal delay={300}>
                                <p className="text-[var(--color-taupe)] text-sm md:text-base leading-relaxed mb-6">
                                    Whether developing a private residential retreat or a high-impact commercial environment, the ethos remains steadfast: quiet restraint, honest materials, and spaces that enrich daily living.
                                </p>
                            </Reveal>
                            <Reveal delay={400}>
                                <p className="text-[var(--color-taupe)] text-sm md:text-base leading-relaxed">
                                    The work spans residential, commercial, and hospitality projects — always with uncompromising focus on spatial proportion and material tactility.
                                </p>
                            </Reveal>
                        </div>
                    </div>
                </div>
            </section>

            {/* DESIGN PHILOSOPHY — ARCHITECTURAL COMPOSITION */}
            <section
                className="py-20 md:py-32 border-t border-[var(--border-subtle)] bg-[var(--color-cream)]/30 text-[var(--color-near-black)]"
                aria-labelledby="philosophy-heading"
            >
                <div className="container-wide">
                    <div className="mb-12 md:mb-16">
                        <Reveal>
                            <span className="section-label block mb-3">
                                Design Philosophy / 01—04
                            </span>
                        </Reveal>

                        <Reveal delay={100}>
                            <h2
                                id="philosophy-heading"
                                className="font-[family-name:var(--font-serif)] text-[clamp(2.5rem,4vw,4rem)] leading-[0.98] font-normal tracking-[-0.03em]"
                            >
                                The anatomy of design.
                            </h2>
                        </Reveal>
                    </div>

                    {/* Architectural grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-5 gap-[2px] border border-[var(--border-subtle)] bg-[var(--border-subtle)]">
                        {[
                            {
                                number: "01",
                                label: "Purpose",
                                title: "Function",
                                description:
                                    "Every design decision begins with how a space will be used. Beauty follows purpose.",
                                layout: "sm:col-span-3",
                                background: "bg-[var(--bg-primary)]",
                            },
                            {
                                number: "02",
                                label: "Texture",
                                title: "Material",
                                description:
                                    "Honest materials, carefully selected and thoughtfully combined, give a space its character.",
                                layout: "sm:col-span-2",
                                background: "bg-[#E7E2D9]",
                            },
                            {
                                number: "03",
                                label: "Balance",
                                title: "Proportion",
                                description:
                                    "The relationship between elements — scale, rhythm, balance — defines how a space feels.",
                                layout: "sm:col-span-2",
                                background: "bg-[#E7E2D9]",
                            },
                            {
                                number: "04",
                                label: "Experience",
                                title: "Atmosphere",
                                description:
                                    "Light, texture, and spatial quality come together to create an experience beyond the visual.",
                                layout: "sm:col-span-3",
                                background: "bg-[var(--bg-primary)]",
                            },
                        ].map((item) => (
                            <div
                                key={item.number}
                                className={`${item.layout} ${item.background} group relative flex min-h-[160px] md:min-h-[190px] flex-col justify-between overflow-hidden p-6 md:p-8 transition-colors duration-500 hover:bg-[#DDD6C9]`}
                            >
                                <div className="flex items-start justify-between">
                                    <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-taupe)]">
                                        {item.number} / {item.label}
                                    </span>
                                    <span className="text-xs text-[var(--color-taupe)]">
                                        +
                                    </span>
                                </div>

                                <div className="relative mt-8">
                                    <h3 className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl font-normal leading-none tracking-[-0.025em] transition-transform duration-500 group-hover:-translate-y-1">
                                        {item.title}
                                    </h3>
                                    <p className="mt-3 max-w-[360px] text-xs md:text-sm leading-[1.7] text-[var(--color-taupe)] transition-colors duration-300 group-hover:text-[var(--color-near-black)]">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-[0.625rem] uppercase tracking-[0.16em] text-[var(--color-warm-gray)]">
                        <p>Four elements. One architectural dialogue.</p>
                        <p>{siteConfig.name}</p>
                    </div>
                </div>
            </section>

            {/* SECOND IMAGE + INQUIRY */}
            <section className="py-20 md:py-32 border-t border-[var(--border-subtle)]">
                <div className="container-wide">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                        <div className="lg:col-span-5 lg:col-start-1">
                            <Reveal delay={100}>
                                <SectionLabel>Collaboration</SectionLabel>
                                <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2.5rem,4vw,4rem)] leading-[0.94] mt-4 mb-8 tracking-[-0.03em]">
                                    Every project starts with listening.
                                </h2>
                            </Reveal>

                            <Reveal delay={200}>
                                <p className="text-[var(--color-taupe)] text-base leading-relaxed mb-6">
                                    Before any sketch is drawn, we invest time in understanding: the site&apos;s natural orientation, the client&apos;s daily rituals, and the desired atmosphere.
                                </p>
                            </Reveal>

                            <Reveal delay={300}>
                                <p className="text-[var(--color-taupe)] text-base leading-relaxed mb-10">
                                    This deep immersion informs every detail that follows — from primary spatial sightlines to the final bespoke millwork and lighting temperatures.
                                </p>
                            </Reveal>

                            <Reveal delay={400}>
                                <Link href="/contact#project-inquiry" className="btn-primary">
                                    Start a conversation
                                    <ArrowUpRight size={14} />
                                </Link>
                            </Reveal>
                        </div>

                        <div className="lg:col-span-6 lg:col-start-7">
                            <Reveal delay={200}>
                                <div className="img-zoom relative aspect-[4/5] overflow-hidden bg-[var(--color-cream)]">
                                    <Image
                                        src="/images/studio-2.png"
                                        alt="Villa living room with exposed timber beams and full-height glazing onto a landscape"
                                        fill
                                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                    />
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
