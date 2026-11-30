
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import SectionLabel from '@/components/ui/SectionLabel';
import Reveal from '@/components/ui/Reveal';

export default function StudioIntro() {
    return (
        <section
            className="py-16 md:py-24 border-t border-[var(--border-subtle)]"
            aria-labelledby="studio-heading"
        >
            <div className="container-wide">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

                    {/* Text Column */}
                    <div className="lg:col-span-5 lg:col-start-1">
                        <Reveal>
                            <SectionLabel>Studio</SectionLabel>
                        </Reveal>

                        <Reveal delay={100}>
                            <h2
                                id="studio-heading"
                                className="font-[family-name:var(--font-serif)] text-[clamp(2.75rem,4.5vw,4.5rem)] leading-[0.96] mt-6 mb-8 font-normal"
                            >
                                Design that begins with listening
                                and ends with atmosphere.
                            </h2>
                        </Reveal>

                        <Reveal delay={200}>
                            <p className="text-[var(--color-taupe)] text-base md:text-lg leading-relaxed max-w-lg">
                                A considered approach to interiors, shaped by context,
                                material, light, and the people who inhabit them.
                            </p>
                        </Reveal>

                        <Reveal delay={300}>
                            <div className="mt-9">
                                <Link
                                    href="/studio"
                                    className="editorial-link inline-flex items-center text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--color-near-black)]"
                                >
                                    Discover the studio
                                    <ArrowUpRight
                                        size={14}
                                        strokeWidth={1.5}
                                        className="ml-2"
                                    />
                                </Link>
                            </div>
                        </Reveal>
                    </div>

                    {/* Image Column */}
                    <div className="lg:col-span-6 lg:col-start-7 lg:mt-6">
                        <Reveal delay={200}>
                            <div className="img-zoom">
                                <Image
                                    src="/images/studio.png"
                                    alt="Open-plan living room and kitchen with pale wood cabinetry and full-height windows"
                                    width={800}
                                    height={1000}
                                    className="w-full h-auto object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                            </div>
                        </Reveal>
                    </div>

                </div>
            </div>
        </section>
    );
}
