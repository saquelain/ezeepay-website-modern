"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { services } from "./nav-links";
import { pill, primary } from "./button-styles";

const details: Record<string, { heading: string; text: string; points?: string[] }> = {
  Banking: {
    heading: "Turn your shop into a mini bank",
    text: "Help customers withdraw, deposit and check their money without a trip to the bank.",
    points: [
      "Cash withdrawal",
      "Cash deposit",
      "Balance enquiry",
      "Mini statement",
      "Aadhaar Pay",
      "UPI cash point",
      "Prepaid cards",
      "Loans",
    ],
  },
  "Recharge and Bills": {
    heading: "Pay every bill at your counter",
    text: "Pay electricity, postpaid and other bills for your customers, and recharge their phones.",
  },
  Insurance: {
    heading: "Insure what matters to your customers",
    text: "Offer cover for their health, vehicles, shops and devices.",
  },
  Travel: {
    heading: "Book every trip from your shop",
    text: "Book trains, flights, buses and hotels for your customers.",
  },
  "E-Governance": {
    heading: "Help with government paperwork",
    text: "File returns and complete PAN, GST and MSME applications for people and businesses.",
  },
  "Neo Banking": {
    heading: "Open bank accounts digitally",
    text: "Help customers open accounts, send and receive money, and apply for cards.",
  },
};

export default function Services() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = services.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section
      aria-labelledby="services-title"
      className="rounded-[2.5rem] bg-white px-5 py-20 sm:px-8 lg:rounded-[4rem] lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="services-title"
          className="max-w-3xl text-balance text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em]"
        >
          60+ services from one app
        </h2>

        <div
          role="tablist"
          aria-labelledby="services-title"
          onKeyDown={onKeyDown}
          className="mt-8 flex flex-wrap gap-2 lg:mt-10"
        >
          {services.map((service, index) => (
            <button
              key={service.title}
              ref={(button) => {
                tabs.current[index] = button;
              }}
              type="button"
              role="tab"
              id={`service-tab-${index}`}
              aria-controls={`service-panel-${index}`}
              aria-selected={index === active}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
              className={`${pill} cursor-pointer ${index === active ? "bg-ink text-white" : "bg-cream hover:bg-peach"}`}
            >
              {service.title}
            </button>
          ))}
        </div>

        {/* The panels share one grid cell, so the page does not jump between tabs. */}
        <div className="mt-8 grid">
          {services.map((service, index) => {
            const { heading, text, points } = details[service.title];
            return (
              <div
                key={service.title}
                role="tabpanel"
                id={`service-panel-${index}`}
                aria-labelledby={`service-tab-${index}`}
                className={`grid gap-x-16 gap-y-8 rounded-[2rem] bg-cream p-7 [grid-area:1/1] transition-opacity duration-300 motion-reduce:transition-none sm:p-10 lg:grid-cols-2 lg:rounded-[2.5rem] lg:p-14 ${index === active ? "" : "invisible opacity-0"}`}
              >
                <div>
                  <h3 className="max-w-lg text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.12] font-medium tracking-[-0.03em] text-balance">
                    {heading}
                  </h3>
                  <p className="mt-4 max-w-md text-lg leading-relaxed">{text}</p>
                  <Link href={service.href} className={`${primary} mt-7 min-h-13 px-7`}>
                    Learn more
                  </Link>
                </div>
                <ul className="grid grid-cols-2 content-start gap-x-6 sm:gap-x-10">
                  {(points ?? service.items.map((item) => item.label)).map((point) => (
                    <li key={point} className="border-b border-ink/15 py-3 sm:py-4 sm:text-lg">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
