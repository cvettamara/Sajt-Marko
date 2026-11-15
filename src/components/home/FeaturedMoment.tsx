import Reveal from '@/components/ui/Reveal';

export default function FeaturedMoment() {
    return (
        <section
            className="bg-[var(--color-cream)] py-20 md:py-28"
            aria-label="Featured moment"
        >
            <div className="container-wide">
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">

                    <div className="lg:col-span-8">
                        <Reveal>
                            <div className="relative aspect-[16/10] md:aspect-[16/9] bg-[var(--color-stone)] overflow-hidden">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-[0.625rem] uppercase tracking-[0.16em] text-[var(--color-taupe)]">
                                        Project image
                                    </span>
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    <div className="lg:col-span-3 lg:col-start-10 lg:pb-4">
                        <Reveal delay={100}>
                            <span className="section-label">
                                Featured moment
                            </span>

                            <p className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl leading-[1.15] mt-5">
                                Architecture shaped through proportion, material and light.
                            </p>

                            <p className="text-sm leading-[1.8] text-[var(--color-taupe)] mt-6">
                                A closer look at the details that define the character of a space.
                            </p>
                        </Reveal>
                    </div>

                </div>
            </div>
        </section>
    );
}