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
      className="w-full bg-[var(--bg-primary)] py-20 md:py-32 border-t border-[var(--border-subtle)]"
    >
      <div className="container-wide flex flex-col items-center text-center">
        <div className="flex flex-col items-center text-center">
          <span className="section-label block mb-4">
            Our expertise
          </span>
          <h2
            id="services-heading"
            className="max-w-[620px] font-[family-name:var(--font-serif)] text-[clamp(2.4rem,4vw,3.75rem)] font-normal leading-[1.02] tracking-[-0.03em] text-[var(--color-near-black)]"
          >
            Spaces shaped with <em className="font-normal italic">intention.</em>
          </h2>
        </div>

        {/* Architectural sketch illustration */}
        <div className="mt-8 flex h-[200px] items-center justify-center md:mt-12 md:h-[230px]">
          <div className="relative h-[190px] w-[260px] md:h-[220px] md:w-[300px]">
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
                className="pointer-events-none absolute inset-0 h-full w-full text-[var(--color-warm-gray)]"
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

        {/* Services Navigation */}
        <nav
          aria-label="Our services"
          className="mt-8 w-full max-w-[820px] md:mt-12"
        >
          <div className="grid grid-cols-2 justify-items-center gap-x-6 gap-y-4 sm:grid-cols-3 sm:gap-x-12 sm:gap-y-6">
            {services.map((service, index) => (
              <Link
                key={service.slug}
                href={`/services#${service.slug}`}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                className={`inline-block px-3 py-2 text-center text-sm md:text-[15px] leading-relaxed transition-colors duration-300 ${
                  active === index
                    ? 'text-[var(--color-near-black)] font-medium'
                    : 'text-[var(--color-taupe)] hover:text-[var(--color-near-black)]'
                }`}
              >
                {service.title}
              </Link>
            ))}
          </div>
        </nav>

        <div className="mt-10 md:mt-14 flex w-full justify-center">
          <Link
            href="/services"
            className="editorial-link inline-flex items-center gap-3 text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--color-near-black)]"
          >
            <span>Explore all services</span>
            <ArrowUpRight
              size={14}
              strokeWidth={1.4}
              className="shrink-0"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
