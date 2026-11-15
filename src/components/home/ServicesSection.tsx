
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const services = [
  {
    title: 'Interior Design',
    slug: 'interior-design',
    paths: [
      'M20 235 H380',
      'M50 235 V120 A40 40 0 0 1 130 120 V235',
      'M170 235 V140 M155 140 H185 L180 118 H160 Z',
      'M220 70 H340 V170 H220 Z',
      'M280 70 V170 M220 120 H340',
      'M210 235 V205 H360 V235',
      'M220 205 V185 H350 V205',
    ],
  },
  {
    title: 'Exterior Design',
    slug: 'exterior-design',
    paths: [
      'M30 255 H370',
      'M80 255 V80 H300 V255',
      'M60 80 H320',
      'M110 110 H150 V150 H110 Z',
      'M170 110 H210 V150 H170 Z',
      'M230 110 H270 V150 H230 Z',
      'M110 180 H150 V220 H110 Z',
      'M200 255 V190 H250 V255',
      'M340 255 V195 M320 195 a20 20 0 1 1 40 0 a20 20 0 1 1 -40 0',
    ],
  },
  {
    title: 'Space Planning',
    slug: 'space-planning',
    paths: [
      'M50 30 H350 V250 H50 Z',
      'M50 140 H200',
      'M200 30 V190',
      'M200 190 H350',
      'M120 140 A28 28 0 0 1 148 112',
      'M200 90 A28 28 0 0 0 172 62',
      'M50 275 H350 M50 268 V282 M350 268 V282',
    ],
  },
  {
    title: '3D Visualization',
    slug: '3d-visualization',
    paths: [
      'M200 30 L320 100 V200 L200 270 L80 200 V100 Z',
      'M200 150 L80 100',
      'M200 150 L320 100',
      'M200 150 V270',
      'M140 125 L260 125',
    ],
  },
  {
    title: 'Furniture & Lighting',
    slug: 'furniture-lighting',
    paths: [
      'M200 15 V90',
      'M140 150 A60 60 0 0 1 260 150 Z',
      'M190 150 a10 10 0 0 0 20 0',
      'M150 175 L105 260',
      'M200 175 V260',
      'M250 175 L295 260',
      'M50 260 H350',
    ],
  },
  {
    title: 'Materials & Consultation',
    slug: 'materials-consultation',
    paths: [
      'M60 50 H180 V170 H60 Z',
      'M60 80 L90 50 M60 110 L120 50 M60 140 L150 50 M60 170 L180 50',
      'M140 100 H260 V220 H140 Z',
      'M220 140 H340 V260 H220 Z',
      'M280 70 a35 35 0 1 0 0.1 0',
    ],
  },
];

export default function ServicesSection() {
  const [active, setActive] = useState(0);

  return (
<section
  aria-labelledby="services-heading"
  style={{
    width: '100%',
    backgroundColor: '#F4F1EC',
    paddingTop: "16px",
paddingBottom: "24px",
  }}
>
      {/* Independent narrow container: no dependence on container-wide */}

<div
  style={{
    width: '100%',
    maxWidth: '900px',
    marginLeft: 'auto',
    marginRight: 'auto',
    paddingLeft: '40px',
    paddingRight: '40px',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  }}
>

        <div className="flex flex-col items-center text-center">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#80786D]">
            Our expertise
          </p>
          <h2
            id="services-heading"
            className="mt-3 max-w-[560px] font-[family-name:var(--font-serif)] text-[clamp(2rem,3vw,2.625rem)] font-normal leading-[1.15] tracking-[-0.025em]"
          >
            Spaces shaped with <em className="font-normal italic">intention.</em>
          </h2>
        </div>

        {/* Sketches retain the original path-by-path drawing effect. */}
        
<div className="mt-6 flex h-[190px] items-center justify-center md:mt-8 md:h-[215px]">
  <div className="relative h-[190px] w-[255px] md:h-[210px] md:w-[280px]">

            {services.map((service, index) => (
              <svg
                key={service.slug}
                viewBox="0 0 400 300"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full text-[#948679]"
              >
                {service.paths.map((path, pathIndex) => (
                  <path
                    key={pathIndex}
                    d={path}
                    pathLength={1}
                    style={{
                      strokeDasharray: 1,
                      strokeDashoffset: active === index ? 0 : 1,
                      transition: active === index
                        ? `stroke-dashoffset 1.1s ease ${pathIndex * 90}ms`
                        : 'stroke-dashoffset 0.3s ease',
                    }}
                  />
                ))}
              </svg>
            ))}
          </div>
        </div>

        {/* Two deliberate rows; the browser cannot wrap all six into one. */}
        
<nav
  aria-label="Our services"
  className="mt-6 w-full max-w-[760px] md:mt-8"
>
  <div className="grid grid-cols-1 justify-items-center gap-y-3 sm:grid-cols-3 sm:gap-x-10 sm:gap-y-5">
    {services.map((service, index) => (
      <Link
        key={service.slug}
        href={`/services#${service.slug}`}
        onMouseEnter={() => setActive(index)}
        onFocus={() => setActive(index)}
        onClick={() => setActive(index)}
        className={`inline-block px-3 py-2 text-center text-[14px] leading-[1.7] transition-colors duration-300 ${
          active === index
            ? 'text-[#292723]'
            : 'text-[#81786F] hover:text-[#292723]'
        }`}
      >
        {service.title}
      </Link>
    ))}
  </div>
</nav>


        
<div
  className="flex w-full justify-center"
  style={{ marginTop: '24px' }}
>
  <Link
    href="/services"
    className="group inline-flex items-center justify-center gap-3 whitespace-nowrap border-b border-[#A99B8B] pb-3 text-[11px] font-normal uppercase leading-relaxed tracking-[0.16em] text-[#292723] transition-colors duration-300 hover:text-[#8F7E6D]"
  >
    <span>Explore all services</span>
    <ArrowUpRight
      size={14}
      strokeWidth={1.3}
      className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    />
  </Link>
</div>

      </div>
    </section>
  );
}
