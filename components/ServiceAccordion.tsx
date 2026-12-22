"use client";

import { useState } from "react";

type Service = { title: string; description: string };

export default function ServiceAccordion({ services }: { services: Service[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="divide-y divide-[#2b2118]/30 overflow-hidden rounded-md border border-[#2b2118]/30">
      {services.map((service, index) => {
        const isOpen = activeIndex === index;

        return (
          <div
            key={service.title}
            onMouseEnter={() => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setActiveIndex(null);
              }
            }}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`servicio-${index}`}
              onFocus={() => setActiveIndex(index)}
              className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left hover:bg-[#272320]/5 focus-visible:outline-2 focus-visible:outline-[#272320]"
            >
              <span className="text-lg font-bold text-[#2b2118] sm:text-xl">
                {service.title}
              </span>
              <span
                aria-hidden="true"
                className={`text-2xl leading-none text-[#2b2118] transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
              >
                +
              </span>
            </button>

            <div
              id={`servicio-${index}`}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-6 text-base leading-relaxed text-[#2b2118] sm:text-lg">
                  {service.description}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
