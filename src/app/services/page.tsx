import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { createPageMetadata } from "@/lib/seo";
import Reveal from "@/components/ui/Reveal";
import { serviceGroups } from "@/data/services";

export const metadata: Metadata = createPageMetadata({
  title: "Design Services",
  description:
    "Interior and exterior design, spatial planning, 3D visualization and design consultation by MARKO.",
  path: "/services",
});

const process = [
  {
    number: "01",
    title: "Discover",
    description: "Understanding the space, your needs and your vision.",
  },
  {
    number: "02",
    title: "Develop",
    description: "Defining the concept and developing the design.",
  },
  {
    number: "03",
    title: "Refine",
    description: "Perfecting the details and bringing the vision together.",
  },
];

const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;

/* PLACEHOLDER PHOTOS (Pexels, free to use).
   They follow the order of serviceGroups: card 1, card 2, card 3, card 4.
   Replace each one with a real photo from your own projects.
   "replaceWith" says what kind of photo to look for. */
const serviceImages = [
  {
    src: pexels(6908500),
    alt: "Contemporary living room interior",
    replaceWith:
      "A finished interior of yours: living room or main space, shot straight on with natural light",
  },
  {
    src: pexels(1396132),
    alt: "Modern house exterior",
    replaceWith:
      "An exterior of one of your projects: facade, entrance or terrace, ideally at dusk or in soft daylight",
  },
  {
    src: pexels(6615235),
    alt: "Architectural sketches and blueprints on a desk",
    replaceWith:
      "A floor plan or layout drawing of yours, or a 3D render of a space from the same project",
  },
  {
    src: pexels(8729977),
    alt: "Designer and client reviewing floor plans together",
    replaceWith:
      "A photo of you with a client, or your materials, samples and mood board on a table",
  },
];

/* Abstract print, kept as a quiet fallback: if a photo ever fails to load,
   this shows through instead of an empty box. */
function Art({ variant }: { variant: number }) {
  const v = variant % 4;

  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="block h-full w-full"
    >
      {v === 0 && (
        <>
          <rect width="400" height="500" fill="#E5DFD6" />
          <path d="M90 500V240a110 110 0 0 1 220 0V500Z" fill="#D3C9BA" />
          <path d="M140 500V250a60 60 0 0 1 120 0V500Z" fill="#F4F1EC" />
          <circle cx="322" cy="92" r="26" fill="#968B7E" />
        </>
      )}

      {v === 1 && (
        <>
          <rect width="400" height="500" fill="#D8CFC1" />
          <circle cx="200" cy="215" r="130" fill="#F4F1EC" />
          <path d="M0 500V350a150 150 0 0 1 150 150Z" fill="#C4B8A6" />
          <circle cx="286" cy="330" r="48" fill="#968B7E" />
        </>
      )}

      {v === 2 && (
        <>
          <rect width="400" height="500" fill="#EBE6DD" />
          <rect x="70" y="260" width="70" height="240" fill="#CFC6B9" />
          <rect x="165" y="180" width="70" height="320" fill="#968B7E" />
          <rect x="260" y="310" width="70" height="190" fill="#BDB2A2" />
          <circle cx="200" cy="120" r="30" fill="#D3C9BA" />
        </>
      )}

      {v === 3 && (
        <>
          <rect width="400" height="500" fill="#E2DBCF" />
          <path d="M40 500a160 160 0 0 1 320 0Z" fill="#D3C9BA" />
          <path d="M95 500a105 105 0 0 1 210 0Z" fill="#F4F1EC" />
          <path d="M150 500a50 50 0 0 1 100 0Z" fill="#968B7E" />
          <circle cx="86" cy="96" r="18" fill="#BDB2A2" />
        </>
      )}
    </svg>
  );
}

/* Tiny marks for the process: empty, half, full circle */
function StageMark({ stage }: { stage: number }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="h-8 w-8">
      <circle
        cx="16"
        cy="16"
        r="14"
        fill="none"
        stroke="#292723"
        strokeWidth="1"
      />
      {stage === 1 && <path d="M16 2a14 14 0 0 1 0 28Z" fill="#292723" />}
      {stage === 2 && <circle cx="16" cy="16" r="14" fill="#292723" />}
    </svg>
  );
}

export default function ServicesPage() {
  const columns = Math.min(serviceGroups.length, 4);

  return (
    <main className="overflow-x-clip bg-[#F4F1EC] text-[#292723]">
      {/* HERO */}
      <section className="page-intro">
        <div className="container-wide">
          <div className="grid gap-8 pb-10 pt-10 md:grid-cols-[1.4fr_0.6fr] md:items-end md:pb-14 md:pt-14">
            <div>
              <Reveal delay={100}>
                <h1 className="max-w-3xl font-[family-name:var(--font-serif)] text-[clamp(2.3rem,4.4vw,4.2rem)] font-normal leading-[1.04] tracking-[-0.04em]">
                  Design with purpose.
                  <br />
                  <span className="italic text-[#80786D]">
                    Spaces with character.
                  </span>
                </h1>
              </Reveal>
            </div>

            <Reveal delay={200}>
              <div className="max-w-sm md:justify-self-end">
                <p className="text-[14px] leading-[1.9] text-[#71695F]">
                  A thoughtful approach to interior and exterior design,
                  combining functionality, proportion and timeless aesthetics.
                </p>

                <Link
                  href="/contact#project-inquiry"
                  className="mt-6 inline-flex items-center gap-4 border-b border-[#292723] pb-2 text-[10px] uppercase tracking-[0.15em] transition-opacity hover:opacity-60"
                >
                  Discuss your project
                  <ArrowUpRight size={14} strokeWidth={1.4} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES: all areas side by side, one screen */}
      <section className="container-wide pb-14 md:pb-20">
        <div className="border-t border-[#D6CEC3] pt-12">
          <div
            style={{ "--cols": columns } as React.CSSProperties}
            className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:gap-x-6 lg:[grid-template-columns:repeat(var(--cols),minmax(0,1fr))]"
          >
            {serviceGroups.map((group, index) => {
              const image = serviceImages[index % serviceImages.length];

              return (
                <Reveal key={group.id} delay={index * 80}>
                  <article
                    id={group.id}
                    className="group flex h-full scroll-mt-24 flex-col"
                  >
                    {/* photo (abstract print sits underneath as a fallback) */}
                    <div className="relative aspect-[5/4] overflow-hidden bg-[#E5DFD6] lg:aspect-[4/5]">
                      <div className="absolute inset-0">
                        <Art variant={index} />
                      </div>

                      <div
                        role="img"
                        aria-label={image.alt}
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                        style={{ backgroundImage: `url("${image.src}")` }}
                      />

                      <div className="absolute bottom-0 left-0 flex items-baseline gap-3 bg-[#F4F1EC] px-4 py-3">
                        <span className="font-[family-name:var(--font-serif)] text-[14px] italic text-[#968B7E]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[9px] uppercase tracking-[0.15em] text-[#81786F]">
                          {group.label}
                        </span>
                      </div>
                    </div>

                    {/* text */}
                    <h3 className="mt-6 font-[family-name:var(--font-serif)] text-[clamp(1.35rem,1.9vw,1.75rem)] font-normal leading-[1.14] tracking-[-0.02em]">
                      {group.headline[0]}{" "}
                      <em className="text-[#80786D]">{group.headline[1]}</em>
                    </h3>

                    <p className="mt-3 text-[12px] leading-[1.85] text-[#71695F]">
                      {group.text}
                    </p>

                    <ul className="mt-5 border-t border-[#D8D0C6]">
                      {group.titles.map((title) => (
                        <li
                          key={title}
                          className="border-b border-[#E3DDD3] py-2.5 text-[12px] text-[#514C45]"
                        >
                          {title}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS: an empty circle fills up as the work progresses */}
      <section id="process" className="border-t border-[#D8D0C6]">
        <div className="container-wide py-14 md:py-20">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <Reveal>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#81786F]">
                  The process
                </p>

                <h2 className="mt-4 font-[family-name:var(--font-serif)] text-[clamp(1.8rem,3vw,2.8rem)] font-normal leading-[1.1] tracking-[-0.03em]">
                  From first idea
                  <br />
                  to final <em className="text-[#80786D]">detail.</em>
                </h2>
              </div>
            </Reveal>

            <div className="grid gap-10 sm:grid-cols-3 sm:gap-6">
              {process.map((step, index) => (
                <Reveal key={step.number} delay={index * 100}>
                  <div>
                    <StageMark stage={index} />

                    <div className="mt-6 border-t border-[#BDB3A6] pt-4">
                      <span className="text-[10px] tracking-[0.12em] text-[#968B7E]">
                        {step.number}
                      </span>

                      <h3 className="mt-4 font-[family-name:var(--font-serif)] text-[22px] font-normal">
                        {step.title}
                      </h3>

                      <p className="mt-3 text-[12px] leading-[1.8] text-[#71695F]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="container-wide border-t border-[#D8D0C6] py-14 md:py-20">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#81786F]">
                Start a conversation
              </p>

              <h2 className="mt-4 font-[family-name:var(--font-serif)] text-[clamp(1.9rem,3.4vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.035em]">
                Have a project in mind?
              </h2>

              <p className="mt-4 text-[13px] leading-[1.8] text-[#71695F]">
                Let&apos;s explore what we can create together.
              </p>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <Link
              href="/contact#project-inquiry"
              className="group inline-flex w-fit items-center gap-5 border-b border-[#292723] pb-3 text-[10px] uppercase tracking-[0.16em] transition-opacity hover:opacity-60"
            >
              Get in touch
              <ArrowUpRight
                size={15}
                strokeWidth={1.4}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}