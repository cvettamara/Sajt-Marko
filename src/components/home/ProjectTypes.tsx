import { projectTypeCategories } from '@/data/services';
import SectionLabel from '@/components/ui/SectionLabel';
import Reveal from '@/components/ui/Reveal';

/**
 * PLACEHOLDER: This section presents potential areas of work.
 * Update when the designer's final market focus is confirmed.
 */
export default function ProjectTypes() {
    return (
        <section
            className="py-8 md:py-12 border-t border-[var(--border-subtle)]"
            aria-labelledby="project-types-heading"
        >
            <div className="container-wide">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                    {/* Left */}
                    <div className="lg:col-span-4">
                        <Reveal>
                            <SectionLabel>Areas of Work</SectionLabel>
                        </Reveal>
                        <Reveal delay={100}>
                            <h2
                                id="project-types-heading"
                                className="font-[family-name:var(--font-serif)] text-[clamp(2.5rem,4vw,4rem)] leading-[0.92] mt-6 mb-6"
                            >
                                Project types &amp; sectors
                            </h2>
                        </Reveal>
                        <Reveal delay={200}>
                            <p className="text-[var(--color-taupe)] text-base leading-relaxed">
                                Working across scales and typologies — from private residences
                                to commercial interiors — with the same commitment to quality and detail.
                            </p>
                        </Reveal>
                    </div>

                    {/* Right */}
                    <div className="lg:col-span-7 lg:col-start-6">
                        <div className="divide-y divide-[var(--border-subtle)]">
                            {projectTypeCategories.map((type, index) => (
                                <Reveal key={type.title} delay={index * 60}>
                                    <div className="py-6 md:py-8 flex items-start justify-between gap-8">
                                        <h3 className="font-[family-name:var(--font-serif)] text-xl md:text-2xl leading-none">
                                            {type.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-[var(--color-taupe)] text-right max-w-xs">
                                            {type.description}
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
