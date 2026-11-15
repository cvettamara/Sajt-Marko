
"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const phases = [
  {
    number: "01",
    label: "Discover",
    title: "Understanding your project.",
    description:
      "We begin with your ideas, requirements and the space itself. This helps establish the goals and direction of the project.",
    result: "A clear starting point",
  },
  {
    number: "02",
    label: "Develop",
    title: "Exploring the possibilities.",
    description:
      "Design concepts, spatial layouts and 3D visualizations help communicate how the proposed space could look and function.",
    result: "A design concept to review",
  },
  {
    number: "03",
    label: "Refine",
    title: "Bringing the details together.",
    description:
      "Materials, furniture and lighting are considered to create a cohesive design that responds to the project's needs.",
    result: "A developed design direction",
  },
];

export default function DesignProcess() {
  const [active, setActive] = useState(0);
  const phase = phases[active];

  return (
    <div>
      {/* PHASE SELECTOR */}
      <div
        role="tablist"
        aria-label="Design process phases"
        className="grid grid-cols-3 gap-3 md:gap-8"
      >
        {phases.map((item, index) => (
          <button
            key={item.number}
            type="button"
            role="tab"
            id={`process-tab-${index}`}
            aria-selected={active === index}
            aria-controls="process-panel"
            onClick={() => setActive(index)}
            className={`group border-t pt-5 text-left transition-colors duration-300 ${
              active === index
                ? "border-[#292723]"
                : "border-[#D6CEC3]"
            }`}
          >
            <span
              className={`font-[family-name:var(--font-serif)] text-[16px] italic ${
                active === index
                  ? "text-[#292723]"
                  : "text-[#80786D]"
              }`}
            >
              {item.number}
            </span>

            <span
              className={`mt-4 block font-[family-name:var(--font-serif)] text-[clamp(19px,2vw,28px)] leading-[1.15] transition-colors ${
                active === index
                  ? "text-[#292723]"
                  : "text-[#80786D]"
              }`}
            >
              {item.label}
            </span>
          </button>
        ))}
      </div>

      {/* ACTIVE PHASE */}
      <div
        id="process-panel"
        role="tabpanel"
        aria-labelledby={`process-tab-${active}`}
        className="mt-12 grid grid-cols-1 gap-8 border-t border-[#D6CEC3] pt-10 md:mt-16 md:grid-cols-12 md:gap-12"
      >
        <div className="md:col-span-6">
          <p className="mb-5 text-[11px] uppercase tracking-[0.18em] text-[#80786D]">
            Phase {phase.number}
          </p>

          <h3 className="font-[family-name:var(--font-serif)] text-[clamp(32px,4vw,54px)] leading-[1.08] tracking-[-0.025em]">
            {phase.title}
          </h3>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <p className="max-w-[420px] text-[15px] leading-[1.9] text-[var(--color-taupe)]">
            {phase.description}
          </p>

          <div className="mt-8 flex items-center gap-3 border-t border-[#D6CEC3] pt-5">
            <ArrowUpRight size={15} />
            <span className="text-[12px] uppercase tracking-[0.12em]">
              {phase.result}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
