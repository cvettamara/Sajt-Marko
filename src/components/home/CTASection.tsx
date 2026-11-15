
import Link from "next/link";

export default function CTASection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="w-full bg-[#F4F1EC] pt-[10px] pb-[40px] md:pb-[55px]"
    >
      <div className="container-wide">
        <div className="border-t border-b border-[#D8D0C6] py-[30px] md:py-[35px]">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center md:gap-12">
            <div>
              <h2
                id="cta-heading"
                className="font-[family-name:var(--font-serif)] text-[clamp(1.8rem,3vw,2.7rem)] font-normal leading-[1.2] tracking-[-0.035em] text-[#292723]"
              >
                A space worth talking about.
              </h2>

              <p className="mt-[14px] text-[13px] leading-[1.8] text-[#766C62]">
                Every great space begins with a conversation.
              </p>
            </div>

            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-5 border-b border-[#292723] pb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#292723] transition-opacity duration-300 hover:opacity-60"
            >
              Let&apos;s talk
              <span className="text-[17px] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
