import Image from 'next/image';
import { philosophyPrinciples } from '@/data/services';
import SectionLabel from '@/components/ui/SectionLabel';
import Reveal from '@/components/ui/Reveal';

export default function Philosophy() {
    return (
        <section
            className="py-16 md:py-24 border-t border-[var(--border-subtle)]"
            aria-labelledby="philosophy-heading"
        >
            <div className="container-wide">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    {/* Image — large, editorial */}
                    <div className="lg:col-span-6 lg:col-start-1">
                        <Reveal>
                            <div className="img-zoom">
                                {/* TODO before launch: verify the draft alt text against the final approved image. */}
                                <Image
                                    src="/images/philosophy.png"
                                    alt="Warmly lit reception lounge with timber millwork and upholstered seating"
                                    width={800}
                                    height={1100}
                                    className="w-full h-auto object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                            </div>
                        </Reveal>
                    </div>

                    {/* Text */}
                    <div className="lg:col-span-5 lg:col-start-8 lg:mt-20">
                        <Reveal>
                            <SectionLabel>Design Philosophy</SectionLabel>
                        </Reveal>

                        <Reveal delay={100}>
                            <h2
                                id="philosophy-heading"
                                className="font-[family-name:var(--font-serif)] text-[clamp(2.5rem,4vw,4rem)] leading-[0.92] mt-6 mb-12 md:mb-16"
                            >
                                What guides the work
                            </h2>
                        </Reveal>

                        <div className="space-y-10 md:space-y-12">
                            {philosophyPrinciples.map((principle, index) => (
                                <Reveal key={principle.title} delay={(index + 1) * 100}>
                                    <div>
                                        <h3 className="font-[family-name:var(--font-serif)] text-2xl leading-none mb-3">
                                            {principle.title}
                                        </h3>
                                        <p className="text-sm text-[var(--color-taupe)] leading-relaxed">
                                            {principle.description}
                                        </p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
