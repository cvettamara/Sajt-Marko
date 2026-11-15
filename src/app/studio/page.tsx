import type { Metadata } from 'next';

import Image from 'next/image';

import Link from 'next/link';

import { ArrowUpRight } from 'lucide-react';


import Reveal from '@/components/ui/Reveal';

import { createPageMetadata } from '@/lib/seo';



export const metadata: Metadata = createPageMetadata({

    title: 'Studio & Design Approach',

    description: 'Discover the interior architecture practice, design principles, and approach behind the portfolio.',

    path: '/studio',

});



/**

 * PLACEHOLDER: All text on this page is temporary.

 * Replace with the designer's real bio, philosophy, and approach.

 */

export default function StudioPage() {

    return (

        <>

            {/* Hero */}
            <section className="page-intro">
                <div className="container-wide">

                    {/* Heading and description */}
                    <div
                        className="grid grid-cols-1 items-end lg:grid-cols-12"
                        style={{
                            columnGap: "40px",
                            rowGap: "24px",
                        }}
                    >

                        {/* LEFT - MAIN HEADING */}
                        <div className="lg:col-span-8">
                            <Reveal delay={100}>
                                <h1
                                    className="font-[family-name:var(--font-serif)] font-normal tracking-[-0.035em]"
                                    style={{
                                        fontSize: "clamp(48px, 6vw, 88px)",
                                        lineHeight: 1.05,
                                        marginTop: "0px",
                                    }}
                                >
                                    Design rooted in purpose,
                                    <span
                                        style={{
                                            display: "block",
                                            fontStyle: "italic",
                                            fontWeight: 400,
                                        }}
                                    >
                                        refined through craft.
                                    </span>
                                </h1>
                            </Reveal>
                        </div>

                        {/* RIGHT - DESCRIPTION */}
                        <Reveal
                            delay={200}
                            className="lg:col-span-3 lg:col-start-10"
                        >
                            <p
                                className="text-[var(--color-taupe)]"
                                style={{
                                    fontSize: "15px",
                                    lineHeight: 1.8,
                                    maxWidth: "300px",
                                }}
                            >
                                A design practice dedicated to creating interiors that serve
                                the people who live and work within them — with honesty,
                                restraint, and attention to detail.
                            </p>
                        </Reveal>

                    </div>
                </div>
            </section>

            {/* Image + About */}
            <section className="pb-20 md:pb-28">
                <div className="container-wide">

                    <div
                        style={{
                            borderTop: "1px solid #D6CEC3",
                            paddingTop: "48px",
                        }}
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

                            <div className="lg:col-span-7">
                                <Reveal>
                                    <div className="img-zoom">
                                        {/* TODO before launch: verify the draft alt text against the final approved image. */}
                                        <Image
                                            src="/images/studio.png"
                                            alt="Open-plan living room and kitchen with pale wood cabinetry and full-height windows"
                                            width={1000}
                                            height={700}
                                            className="w-full h-auto object-cover"
                                            priority
                                            sizes="(max-width: 1024px) 100vw, 58vw"
                                        />
                                    </div>
                                </Reveal>
                            </div>

                            <div className="lg:col-span-4 lg:col-start-9 flex flex-col justify-center">
                                <Reveal delay={100}>
                                    <h2 className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl mb-6">
                                        About the practice
                                    </h2>
                                </Reveal>
                                <Reveal delay={200}>
                                    <p className="text-[var(--color-taupe)] text-base leading-relaxed mb-6">
                                        The studio approaches each project as a unique problem — shaped by its context,
                                        its constraints, and the aspirations of the people involved. There are no templates.
                                        Every solution is developed from the ground up.
                                    </p>
                                </Reveal>
                                <Reveal delay={300}>
                                    <p className="text-[var(--color-taupe)] text-base leading-relaxed mb-6">
                                        Whether working on a compact apartment renovation or a large-scale commercial interior,
                                        the commitment remains the same: considered design, honest materials, and spaces
                                        that improve daily life.
                                    </p>
                                </Reveal>
                                <Reveal delay={400}>
                                    <p className="text-[var(--color-taupe)] text-base leading-relaxed">
                                        The work spans residential, commercial, and hospitality projects —
                                        always with an emphasis on spatial quality, material integrity, and functional clarity.
                                    </p>
                                </Reveal>
                            </div>

                        </div>
                    </div>

                </div>
            </section>





            {/* Design Philosophy — Architectural Composition */}

            <section

                className="bg-[#F4F1EC] text-[#292723] py-5 md:py-7"

                aria-labelledby="philosophy-heading"

            >

                <div className="container-wide">



                    {/* Section heading */}

                    <div className="mb-4 md:mb-5">

                        <Reveal>

                            <p className="text-[10px] uppercase tracking-[0.2em] text-[#81786F]">

                                Design Philosophy / 01—04

                            </p>

                        </Reveal>



                        <Reveal delay={100}>

                            <h2

                                id="philosophy-heading"

                                className="mt-2 font-[family-name:var(--font-serif)] text-[clamp(1.9rem,2.8vw,2.8rem)] leading-[1] font-normal"

                            >

                                The anatomy of design.

                            </h2>

                        </Reveal>

                    </div>



                    {/* Architectural composition */}

                    <div className="grid grid-cols-1 sm:grid-cols-5 gap-[3px] border border-[#B8AFA3] bg-[#B8AFA3]">



                        {[

                            {

                                number: "01",

                                label: "Purpose",

                                title: "Function",

                                description:

                                    "Every design decision begins with how a space will be used. Beauty follows purpose.",

                                layout: "sm:col-span-3",

                                background: "bg-[#EAE5DC]",

                            },

                            {

                                number: "02",

                                label: "Texture",

                                title: "Material",

                                description:

                                    "Honest materials, carefully selected and thoughtfully combined, give a space its character.",

                                layout: "sm:col-span-2",

                                background: "bg-[#E1DAD0]",

                            },

                            {

                                number: "03",

                                label: "Balance",

                                title: "Proportion",

                                description:

                                    "The relationship between elements — scale, rhythm, balance — defines how a space feels.",

                                layout: "sm:col-span-2",

                                background: "bg-[#E1DAD0]",

                            },

                            {

                                number: "04",

                                label: "Experience",

                                title: "Atmosphere",

                                description:

                                    "Light, texture, and spatial quality come together to create an experience beyond the visual.",

                                layout: "sm:col-span-3",

                                background: "bg-[#EAE5DC]",

                            },

                        ].map((item) => (

                            <div

                                key={item.number}

                                className={`${item.layout} ${item.background} group relative flex min-h-[138px] flex-col justify-between overflow-hidden p-4 md:min-h-[155px] md:p-4 transition-colors duration-500 hover:bg-[#D5CCBF]`}

                            >

                                {/* Architectural reference */}

                                <div className="flex items-start justify-between">

                                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#81786F]">

                                        {item.number} / {item.label}

                                    </span>



                                    <span className="text-[10px] text-[#81786F]">

                                        +

                                    </span>

                                </div>



                                {/* Content */}

                                <div className="relative">

                                    <h3 className="font-[family-name:var(--font-serif)] text-[clamp(1.7rem,2.4vw,2.5rem)] font-normal leading-none tracking-[-0.025em] transition-transform duration-500 group-hover:-translate-y-1">

                                        {item.title}

                                    </h3>



                                    <p className="mt-2 max-w-[340px] text-[12px] leading-[1.5] text-[#756F67] transition-colors duration-300 group-hover:text-[#49443D]">

                                        {item.description}

                                    </p>

                                </div>



                                {/* Subtle drafting corner */}

                                <div

                                    aria-hidden="true"

                                    className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 border-l border-t border-[#B8AFA3] opacity-50"

                                />

                            </div>

                        ))}



                    </div>



                    {/* Editorial footer */}

                    <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

                        <p className="text-[10px] uppercase tracking-[0.13em] text-[#81786F]">

                            Four elements. One design language.

                        </p>



                        <p className="text-[10px] uppercase tracking-[0.13em] text-[#81786F]">

                            MARKO / STUDIO

                        </p>

                    </div>



                </div>

            </section>





            {/* Second Image + Approach */}

            <section className="py-20 md:py-28">

                <div className="container-wide">

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

                        <div className="lg:col-span-5 lg:col-start-1 lg:mt-16">



                            <Reveal delay={100}>

                                <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2.5rem,4vw,4rem)] leading-[0.92] mt-6 mb-8">

                                    Every project starts with listening

                                </h2>

                            </Reveal>

                            <Reveal delay={200}>

                                <p className="text-[var(--color-taupe)] text-base leading-relaxed mb-6">

                                    Before any design begins, there is a process of understanding.

                                    Understanding the space, the site, the daily rituals of the people who will use it,

                                    and the atmosphere they are looking for.

                                </p>

                            </Reveal>

                            <Reveal delay={300}>

                                <p className="text-[var(--color-taupe)] text-base leading-relaxed mb-8">

                                    This understanding shapes everything that follows — from the spatial layout

                                    to the final material and lighting choices.

                                </p>

                            </Reveal>

                            <Reveal delay={400}>

                                <Link href="/contact" className="btn-primary">

                                    Start a conversation

                                    <ArrowUpRight size={14} />

                                </Link>

                            </Reveal>

                        </div>



                        <div className="lg:col-span-6 lg:col-start-7">

                            <Reveal delay={200}>

                                <div className="img-zoom">

                                    {/* TODO before launch: verify the draft alt text against the final approved image. */}

                                    <Image

                                        src="/images/studio-2.png"

                                        alt="Villa living room with exposed timber beams and full-height glazing onto a landscape"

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

        </>

    );

}
