'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import heroImg from '../../../public/images/hero-v2.png';

export default function Hero() {
    const [imageLoaded, setImageLoaded] = useState(false);
    const [spotlight, setSpotlight] = useState({
        x: 50,
        y: 50,
        visible: false,
    });

    const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
        const rect = event.currentTarget.getBoundingClientRect();

        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;

        setSpotlight({
            x,
            y,
            visible: true,
        });
    };

    const handleMouseLeave = () => {
        setSpotlight((current) => ({
            ...current,
            visible: false,
        }));
    };

    return (
        <section
            className="relative min-h-[680px] h-svh max-h-[1100px] flex items-end overflow-hidden bg-[#11100e]"
            aria-label="Hero"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* Background image */}
            <div className="absolute inset-0 z-0 bg-[#11100e] motion-safe:animate-[heroZoom_2.6s_cubic-bezier(0.22,1,0.36,1)_both]">
                <Image
                    src={heroImg}
                    alt="Dramatic architectural interior with dark wood, concrete, and controlled natural light"
                    fill
                    priority
                    placeholder="blur"
                    onLoad={() => setImageLoaded(true)}
                    className={`object-cover transition-opacity duration-700 ease-out ${
                        imageLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                    sizes="100vw"
                    quality={85}
                />
            </div>

            {/* Original dark gradient */}
            <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[rgba(17,16,14,0.88)] via-[rgba(17,16,14,0.2)] to-[rgba(17,16,14,0.15)]" />

            {/* Cursor spotlight */}
            <div
                className="absolute inset-0 z-[2] pointer-events-none hidden md:block transition-opacity duration-500"
                style={{
                    opacity: spotlight.visible ? 1 : 0,
                    background: `
            radial-gradient(
              circle 200px at ${spotlight.x}% ${spotlight.y}%,
              rgba(255, 245, 225, 0.24) 0%,
              rgba(255, 245, 225, 0.13) 35%,
              rgba(255, 245, 225, 0.05) 60%,
              transparent 78%
            )
          `,
                }}
                aria-hidden="true"
            />

            {/* Content */}
            <div className="relative z-10 container-wide pb-14 md:pb-20 w-full">
                <div className="lg:max-w-[66%]">
                    {/* Label */}
                    <span className="section-label section-label-light block mb-7 md:mb-9 motion-safe:animate-[heroFade_1s_ease-out_both] [animation-delay:200ms]">
                        Interior & Exterior Design
                    </span>

                    {/* Headline */}
                    <h1 className="font-[family-name:var(--font-serif)] text-[clamp(3.5rem,9.5vw,9rem)] leading-[0.92] tracking-[-0.02em] text-[var(--color-offwhite)] mb-8 md:mb-10 font-light">
                        <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                            <span className="block motion-safe:animate-[heroRise_1.2s_cubic-bezier(0.22,1,0.36,1)_both] [animation-delay:350ms]">
                                Spaces
                            </span>
                        </span>

                        <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                            <span className="block motion-safe:animate-[heroRise_1.2s_cubic-bezier(0.22,1,0.36,1)_both] [animation-delay:500ms]">
                                with purpose.
                            </span>
                        </span>
                    </h1>

                    {/* Supporting copy */}
                    <p className="text-[var(--color-stone)] text-sm md:text-[0.9375rem] max-w-md mb-8 md:mb-10 leading-[1.85] motion-safe:animate-[heroFade_1s_ease-out_both] [animation-delay:900ms]">
                        Refined interiors where every detail serves the space
                        and the people in it.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-wrap items-center gap-x-8 gap-y-5 motion-safe:animate-[heroFade_1s_ease-out_both] [animation-delay:1100ms]">
                        <Link
                            href="/projects"
                            className="btn-primary !bg-[var(--color-offwhite)] !text-[var(--color-near-black)] hover:!bg-white"
                        >
                            Explore projects
                        </Link>

                        <Link
                            href="/contact#project-inquiry"
                            className="editorial-link text-[0.6875rem] uppercase text-[var(--color-offwhite)]"
                        >
                            Start a project
                            <ArrowUpRight size={14} className="inline ml-2" />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div
                className="absolute bottom-8 right-8 z-10 hidden md:flex flex-col items-center gap-2 text-[var(--color-warm-gray)]"
                aria-hidden="true"
            >
                <span className="text-[0.5625rem] uppercase tracking-[0.15em] rotate-90 origin-center mb-8">
                    Scroll
                </span>

                <div className="w-px h-12 bg-[var(--color-warm-gray)]/40 relative overflow-hidden">
                    <div className="w-full h-1/2 bg-[var(--color-warm-gray)] animate-[scrollDown_2s_ease-in-out_infinite]" />
                </div>
            </div>
        </section>
    );
}