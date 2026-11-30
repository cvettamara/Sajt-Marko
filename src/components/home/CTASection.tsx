import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export default function CTASection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="w-full bg-[var(--bg-primary)] py-20 md:py-32 border-t border-[var(--border-subtle)]"
    >
      <div className="container-wide">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end md:gap-16">
          <Reveal>
            <span className="section-label block mb-4">
              Start a project
            </span>
            <h2
              id="cta-heading"
              className="font-[family-name:var(--font-serif)] text-[clamp(2.5rem,4.5vw,4.5rem)] font-normal leading-[0.96] tracking-[-0.03em] text-[var(--color-near-black)] max-w-xl"
            >
              A space worth talking about.
            </h2>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-[var(--color-taupe)] max-w-md">
              Every great space begins with a conversation. Tell us about your vision.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <Link
              href="/contact#project-inquiry"
              className="editorial-link inline-flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-[var(--color-near-black)] pb-1"
            >
              <span>Start a conversation</span>
              <ArrowUpRight
                size={16}
                strokeWidth={1.4}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
