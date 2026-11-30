import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { createPageMetadata } from "@/lib/seo";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { serviceGroups } from "@/data/services";

export const metadata: Metadata = createPageMetadata({
  title: "Design Services",
  description:
    "Interior and exterior design, spatial planning, 3D visualization, and design consultation by MARKO.",
  path: "/services",
});

const serviceVisuals = [
  {
    src: "/images/projects/placeholder_1.png",
    alt: "Urban residence interior with natural materials and architectural lighting",
  },
  {
    src: "/images/projects/placeholder_2.png",
    alt: "Contemporary workspace design with warm wood and steel detailing",
  },
  {
    src: "/images/projects/placeholder_3.png",
    alt: "Boutique hospitality reception and lounge with tailored materiality",
  },
];

const processSteps = [
  {
    number: "01",
    phase: "Discovery",
    title: "Understanding the space",
    description:
      "Every project begins with listening — analyzing the physical space, understanding how you live or work, and establishing the core functional needs.",
  },
  {
    number: "02",
    phase: "Development",
    title: "Defining the concept",
    description:
      "Translating the brief into a spatial layout, materiality direction, and photorealistic 3D visualizations to experience the atmosphere before construction begins.",
  },
  {
    number: "03",
    phase: "Refinement",
    title: "Perfecting every detail",
    description:
      "Selecting bespoke furniture, architectural lighting, and bespoke finishes so that every junction, surface, and texture performs in quiet harmony.",
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-[var(--bg-primary)] text-[var(--color-near-black)]">
      {/* PAGE INTRO */}
      <section className="page-intro">
        <div className="container-wide">
          <div className="grid grid-cols-1 items-end lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-8">
              <Reveal delay={100}>
                <span className="section-label block mb-4">Services</span>
                <h1 className="font-[family-name:var(--font-serif)] text-[clamp(3.5rem,7vw,7rem)] font-normal leading-[0.92] tracking-[-0.035em] text-[var(--color-near-black)]">
                  Design with purpose.
                  <span className="block font-normal italic text-[var(--color-taupe)]">
                    Spaces with character.
                  </span>
                </h1>
              </Reveal>
            </div>

            <Reveal delay={200} className="lg:col-span-4 lg:col-start-9">
              <p className="text-base md:text-lg leading-relaxed text-[var(--color-taupe)]">
                A considered architectural approach to interior and exterior environments, combining proportion, material honesty, and spatial clarity.
              </p>
              <div className="mt-8">
                <Link
                  href="/contact#project-inquiry"
                  className="editorial-link inline-flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-[var(--color-near-black)]"
                >
                  Discuss your project
                  <ArrowUpRight size={14} strokeWidth={1.4} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICE DISCIPLINES */}
      <section className="py-16 md:py-24 border-t border-[var(--border-subtle)]" aria-label="Service disciplines">
        <div className="container-wide space-y-24 md:space-y-36">
          {serviceGroups.map((group, index) => {
            const visual = serviceVisuals[index % serviceVisuals.length];
            const isReversed = index % 2 === 1;

            return (
              <article
                key={group.id}
                id={group.id}
                className="scroll-mt-28"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? "lg:col-start-6 lg:order-2" : "lg:col-start-1 lg:order-1"
                    }`}
                  >
                    <Reveal>
                      <div className="img-zoom relative aspect-[16/11] overflow-hidden bg-[var(--color-cream)]">
                        <Image
                          src={visual.src}
                          alt={visual.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          priority={index === 0}
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                        />
                        <div className="absolute top-5 left-5 text-[var(--color-offwhite)] text-[0.625rem] tracking-[0.18em] uppercase pointer-events-none bg-[var(--color-near-black)]/40 backdrop-blur-xs px-3 py-1.5">
                          DISCIPLINE — 0{index + 1}
                        </div>
                      </div>
                    </Reveal>
                  </div>

                  {/* Text Column */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? "lg:col-start-1 lg:order-1" : "lg:col-start-8 lg:order-2"
                    }`}
                  >
                    <Reveal delay={120}>
                      <span className="section-label block mb-3">
                        {group.label}
                      </span>
                      <h2 className="font-[family-name:var(--font-serif)] text-3xl md:text-5xl font-normal leading-[1.05] tracking-[-0.025em] text-[var(--color-near-black)]">
                        {group.headline[0]}{" "}
                        <em className="italic text-[var(--color-taupe)]">
                          {group.headline[1]}
                        </em>
                      </h2>
                      <p className="mt-5 text-sm md:text-base leading-[1.8] text-[var(--color-taupe)]">
                        {group.text}
                      </p>

                      {/* Capabilities list */}
                      <div className="mt-8 pt-6 border-t border-[var(--border-subtle)]">
                        <span className="text-[0.625rem] uppercase tracking-[0.16em] text-[var(--color-warm-gray)] block mb-4">
                          Capabilities
                        </span>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                          {group.titles.map((title) => (
                            <li
                              key={title}
                              className="text-xs text-[var(--color-near-black)] font-medium flex items-center gap-2 py-1"
                            >
                              <span className="w-1 h-1 rounded-full bg-[var(--color-taupe)]" />
                              {title}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* DESIGN PROCESS TIMELINE */}
      <section id="process" className="py-20 md:py-32 border-t border-[var(--border-subtle)] bg-[var(--color-cream)]/35">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-16 md:mb-24">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionLabel>Our Method</SectionLabel>
                <h2 className="mt-4 font-[family-name:var(--font-serif)] text-[clamp(2.5rem,4vw,4rem)] font-normal leading-[0.96] tracking-[-0.03em] text-[var(--color-near-black)]">
                  From initial concept to final <em className="italic text-[var(--color-taupe)]">detail.</em>
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 lg:pt-3">
              <Reveal delay={100}>
                <p className="text-base leading-relaxed text-[var(--color-taupe)]">
                  Every architectural project follows an intentional, collaborative progression. We believe in complete transparency, rigorous detail control, and continuous dialogue from first sketch to hand-over.
                </p>
              </Reveal>
            </div>
          </div>

          {/* 3-Step Process Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 120}>
                <div className="border-t border-[var(--border-subtle)] pt-8 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-[family-name:var(--font-serif)] text-3xl text-[var(--color-taupe)]">
                        {step.number}
                      </span>
                      <span className="section-label">
                        {step.phase}
                      </span>
                    </div>

                    <h3 className="font-[family-name:var(--font-serif)] text-2xl font-normal leading-tight text-[var(--color-near-black)] mb-3">
                      {step.title}
                    </h3>

                    <p className="text-xs md:text-sm leading-[1.8] text-[var(--color-taupe)]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CONVERSATION CTA */}
      <section className="py-20 md:py-32 border-t border-[var(--border-subtle)]">
        <div className="container-wide flex flex-col items-start justify-between gap-10 md:flex-row md:items-end md:gap-16">
          <Reveal>
            <span className="section-label block mb-4">
              Get in Touch
            </span>
            <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2.5rem,4.5vw,4.5rem)] font-normal leading-[0.96] tracking-[-0.03em] text-[var(--color-near-black)] max-w-xl">
              Have a project in mind?
            </h2>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-[var(--color-taupe)] max-w-md">
              Let&apos;s explore how thoughtful architecture and interior design can transform your space.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <Link
              href="/contact#project-inquiry"
              className="editorial-link inline-flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-[var(--color-near-black)] pb-1"
            >
              <span>Start a conversation</span>
              <ArrowUpRight
                size={16}
                strokeWidth={1.4}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
