
import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import { siteConfig } from "@/data/siteConfig";
import { createPageMetadata } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = createPageMetadata({
  title: "Contact the Studio",
  description:
    "Get in touch with MARKO about your next architecture or interior design project.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="bg-[#F4F1EC] text-[#292723]">

      {/* INTRODUCTION */}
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
                  Let&apos;s talk about
                  <span
                    style={{
                      display: "block",
                      fontStyle: "italic",
                      fontWeight: 400,
                    }}
                  >
                    your project.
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
                Every great space begins with a conversation.
                Tell us what you have in mind.
              </p>
            </Reveal>

          </div>
        </div>
      </section>

      {/* CONTACT DETAILS AND FORM */}
      <section className="pb-20 md:pb-28">
        <div className="container-wide">

          <div
            style={{
              borderTop: "1px solid #D6CEC3",
              paddingTop: "48px",
            }}
          >
            <div
              className="grid grid-cols-1 lg:grid-cols-12"
              style={{
                columnGap: "48px",
                rowGap: "60px",
              }}
            >

              {/* LEFT SIDE - CONTACT DETAILS */}
              <Reveal className="lg:col-span-4">
                <aside>
                  <p className="mb-10 text-[10px] uppercase tracking-[0.2em] text-[#80786D]">
                    01 / Get in touch
                  </p>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "36px",
                    }}
                  >

                    {siteConfig.email && (
                      <div>
                        <p className="mb-3 text-[10px] uppercase tracking-[0.15em] text-[#80786D]">
                          Email
                        </p>

                        <a
                          href={`mailto:${siteConfig.email}`}
                          className="inline-flex items-center gap-2 text-[16px] transition-opacity hover:opacity-60"
                        >
                          {siteConfig.email}
                          <ArrowUpRight
                            size={15}
                            strokeWidth={1.5}
                          />
                        </a>
                      </div>
                    )}

                    {siteConfig.phone && (
                      <div>
                        <p className="mb-3 text-[10px] uppercase tracking-[0.15em] text-[#80786D]">
                          Phone
                        </p>

                        <a
                          href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                          className="text-[16px] transition-opacity hover:opacity-60"
                        >
                          {siteConfig.phone}
                        </a>
                      </div>
                    )}

                    {siteConfig.location && (
                      <div>
                        <p className="mb-3 text-[10px] uppercase tracking-[0.15em] text-[#80786D]">
                          Location
                        </p>

                        <p className="text-[16px]">
                          {siteConfig.location}
                        </p>
                      </div>
                    )}

                  </div>
                </aside>
              </Reveal>

              {/* RIGHT SIDE - PROJECT INQUIRY */}
              <Reveal
                delay={100}
                className="lg:col-span-7 lg:col-start-6"
              >
                <div
                  id="project-inquiry"
                  className="scroll-mt-32 lg:pl-[55px]"
                >
                  <div
                    style={{
                      marginBottom: "42px",
                      paddingBottom: "20px",
                      borderBottom: "1px solid #D6CEC3",
                    }}
                  >
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#80786D]">
                      02 / Project inquiry
                    </p>
                  </div>

                  <ContactForm />
                </div>
              </Reveal>

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
