import { processSteps } from '@/data/services';
import Reveal from '@/components/ui/Reveal';

export default function Process() {
    return (
        <section
            className="bg-[var(--color-offwhite)] text-[var(--color-near-black)] py8 md:py-12"
            aria-labelledby="process-heading"
        >
            <div className="container-wide">

                {/* Heading */}
                <div className="grid lg:grid-cols-12 gap-8 mb-24 md:mb-28 lg:mb-32">
                    <div className="lg:col-span-3">
                        <Reveal>
                            <span className="section-label">
                                Our process
                            </span>
                        </Reveal>
                    </div>

                    <div className="lg:col-span-6 lg:col-start-5">
                        <Reveal delay={100}>
                            <h2
                                id="process-heading"
                                className="font-[family-name:var(--font-serif)] text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.08] font-normal"
                            >
                                From first idea
                                <br />
                                to final detail.
                            </h2>
                        </Reveal>
                    </div>
                </div>

                {/* Desktop timeline */}
                <ol className="hidden lg:grid grid-cols-6 gap-6 relative">

                    {/* One continuous line */}
                    <div
                        className="absolute top-[5px] left-0 right-0 h-px bg-[var(--color-stone)]"
                        aria-hidden="true"
                    />

                    {processSteps.map((step, index) => (
                        <li
                            key={step.number}
                            className="relative pt-12 pb-16"
                        >
                            {/* Point - OUTSIDE Reveal */}
                            <span
                                className="absolute top-[1px] left-0 w-[9px] h-[9px] rounded-full bg-[var(--color-dark-brown)] z-10"
                                aria-hidden="true"
                            />

                            <Reveal delay={index * 80}>
                                <div>
                                    {/* Number */}
                                    <span className="block text-[0.65rem] tracking-[0.16em] text-[var(--color-taupe)] mb-3">
                                        {step.number}
                                    </span>

                                    {/* Title */}
                                    <h3 className="font-[family-name:var(--font-serif)] text-[1.35rem] xl:text-[1.5rem] leading-[1.3] font-normal max-w-[190px]">
                                        {step.title}
                                    </h3>
                                </div>
                            </Reveal>
                        </li>
                    ))}
                </ol>

                {/* Mobile / tablet */}
                <ol className="lg:hidden border-t border-[var(--color-stone)]">
                    {processSteps.map((step, index) => (
                        <li
                            key={step.number}
                            className="py-7 border-b border-[var(--color-stone)]"
                        >
                            <Reveal delay={index * 50}>
                                <div className="grid grid-cols-[55px_1fr] gap-6">
                                    <span className="text-[0.65rem] tracking-[0.16em] text-[var(--color-taupe)]">
                                        {step.number}
                                    </span>

                                    <h3 className="font-[family-name:var(--font-serif)] text-xl leading-[1.3] font-normal">
                                        {step.title}
                                    </h3>
                                </div>
                            </Reveal>
                        </li>
                    ))}
                </ol>

            </div>
        </section>
    );
}