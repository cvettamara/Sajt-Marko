"use client";

import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { mainNavigation } from "@/data/navigation";

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Behance", href: "https://www.behance.net/" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="w-full bg-[var(--color-near-black)] text-[var(--color-offwhite)] pt-16 pb-12 md:pt-24 md:pb-16 border-t border-[var(--color-charcoal)]"
    >
      <div className="container-wide">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 pb-16 md:pb-20 border-b border-[rgba(245,240,235,0.12)]">
          {/* Brand Column */}
          <div className="md:col-span-5 lg:col-span-5 flex flex-col justify-between">
            <div>
              <Link
                href="/"
                className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl tracking-[0.04em] text-[var(--color-offwhite)] transition-opacity hover:opacity-80"
              >
                {siteConfig.name}
              </Link>
              <p className="mt-3 text-[0.6875rem] uppercase tracking-[0.16em] text-[var(--color-warm-gray)]">
                {siteConfig.tagline}
              </p>
              <p className="mt-4 text-xs text-[var(--color-taupe)] max-w-sm leading-relaxed">
                {siteConfig.description}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[rgba(245,240,235,0.08)]">
              <span className="text-[0.625rem] uppercase tracking-[0.14em] text-[var(--color-warm-gray)] block mb-1">
                Studio Location
              </span>
              <span className="text-xs text-[var(--color-offwhite)]">
                {siteConfig.location}
              </span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 lg:col-span-3 lg:col-start-7">
            <span className="section-label section-label-light block mb-6">
              Navigation
            </span>
            <nav className="flex flex-col space-y-3" aria-label="Footer navigation">
              {mainNavigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-xs uppercase tracking-[0.1em] text-[var(--color-warm-gray)] hover:text-[var(--color-offwhite)] transition-colors duration-200"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact#project-inquiry"
                className="text-xs uppercase tracking-[0.1em] text-[var(--color-offwhite)] hover:text-white transition-colors duration-200 inline-flex items-center gap-1.5 pt-2"
              >
                <span>Start a Project</span>
                <ArrowUpRight size={12} />
              </Link>
            </nav>
          </div>

          {/* Contact & Social Column */}
          <div className="md:col-span-4 lg:col-span-3">
            <span className="section-label section-label-light block mb-6">
              Inquiries
            </span>
            <div className="flex flex-col space-y-4">
              <a
                href={`mailto:${siteConfig.email}`}
                className="group inline-flex items-center gap-2 text-xs md:text-sm text-[var(--color-offwhite)] transition-opacity hover:opacity-70 break-all"
              >
                <span>{siteConfig.email}</span>
                <ArrowUpRight size={13} className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <div className="pt-6 border-t border-[rgba(245,240,235,0.08)]">
                <span className="section-label section-label-light block mb-4">
                  Follow
                </span>
                <div className="flex items-center gap-6">
                  {socialLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs tracking-[0.06em] text-[var(--color-warm-gray)] hover:text-[var(--color-offwhite)] transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span className="text-[0.6875rem] tracking-[0.08em] text-[var(--color-warm-gray)]">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--color-offwhite)] transition-opacity hover:opacity-70"
          >
            <span>Back to top</span>
            <ArrowUp
              size={13}
              className="transition-transform group-hover:-translate-y-1"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
