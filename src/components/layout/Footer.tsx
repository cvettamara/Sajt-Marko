
"use client";

import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";

const socialLinks = [
  { label: "Behance", href: "https://www.behance.net/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
  className="w-full"
  style={{
    backgroundColor: "#242321",
    color: "#F4F1EC",
    paddingTop: "22px",
    paddingBottom: "14px",
  }}
>
      <div className="container-wide">
        {/* Main row */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">

          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-serif leading-none tracking-[-0.045em] text-[#F4F1EC]"
              style={{ fontSize: "clamp(36px, 3.5vw, 48px)" }}
            >
              MARKO
            </Link>

            <p
              style={{ marginTop: "5px" }}
              className="text-[10px] uppercase tracking-[0.18em] text-[#AFA9A0]"
            >
              Architecture & Interior Design
            </p>
          </div>

          {/* Contact and social */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2"
            style={{ columnGap: "65px", rowGap: "14px" }}
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#918B84]">
                Contact
              </p>

              <div
                className="flex flex-col items-start"
                style={{ marginTop: "8px", gap: "7px" }}
              >
                <a
href="mailto:msimonovski.contact@gmail.com"                  className="group inline-flex items-center gap-2 text-[13px] text-[#F4F1EC] transition-opacity hover:opacity-60"
                >
                  msimonovski.contact@gmail.com
                  <ArrowUpRight size={13} />
                </a>

                <a
                  href="tel:+38900000000"
                  className="text-[13px] text-[#F4F1EC] transition-opacity hover:opacity-60"
                >
                  +389 XX XXX XXX
                </a>
              </div>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#918B84]">
                Social
              </p>

              <div
                className="flex flex-col items-start"
                style={{ marginTop: "8px", gap: "7px" }}
              >
                {socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-[13px] text-[#F4F1EC] transition-opacity hover:opacity-60"
                  >
                    {item.label}
                    <ArrowUpRight
                      size={12}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom divider */}
        <div
          style={{
            width: "100%",
            height: "1px",
            backgroundColor: "#494640",
            marginTop: "16px",
            marginBottom: "12px",
          }}
        />

        {/* Bottom row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <span className="text-[10px] tracking-[0.06em] text-[#918B84]">
            © {new Date().getFullYear()} MARKO STUDIO
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 self-start text-[10px] uppercase tracking-[0.14em] text-[#F4F1EC] transition-opacity hover:opacity-60 sm:self-auto"
          >
            Back to top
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
