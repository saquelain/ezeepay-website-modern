"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { services } from "./nav-links";
import { pill } from "./button-styles";

// The photos are free stock photos from pexels.com. The number is the photo's id there.
const details: Record<
  string,
  { label: string; heading: string; text: string; image: string; alt: string }
> = {
  Banking: {
    label: "AePS and Micro ATM",
    heading: "Turn your shop into a mini bank",
    text: "Offer cash withdrawal, cash deposit, balance enquiry, mini statements, Aadhaar Pay and loans, without a trip to the bank.",
    image: "/services/banking.webp", // 40493535, cropped to leave out another brand's card machine
    alt: "A woman in an orange sari working in a shop",
  },
  "Recharge and Bills": {
    label: "Mobile, DTH, OTT and BBPS",
    heading: "Pay every bill at your counter",
    text: "Pay electricity, postpaid and other bills for your customers, and recharge their phones.",
    image: "/services/recharge.webp", // 4307713
    alt: "A smiling man in a turban talking on his phone",
  },
  Insurance: {
    label: "Health, motor, shop and device",
    heading: "Insure what matters to your customers",
    text: "Offer cover for their health, vehicles, shops and devices, all from one place.",
    image: "/services/insurance.webp", // 28643692
    alt: "Parents playing with their baby at home",
  },
  Travel: {
    label: "IRCTC, flight, bus and hotel",
    heading: "Book every trip from your shop",
    text: "Book trains, flights, buses and hotels for your customers.",
    image: "/services/travel.webp", // 13071541
    alt: "A train leaving an Indian railway station",
  },
  "E-Governance": {
    label: "PAN, ITR, GST and MSME",
    heading: "Help with government paperwork",
    text: "File returns and complete PAN, GST and MSME applications for people and businesses.",
    image: "/services/e-governance.webp", // 4307970
    alt: "A woman working on her laptop at home",
  },
  "Neo Banking": {
    label: "Accounts, cards, UPI and loans",
    heading: "Open bank accounts digitally",
    text: "Help customers open accounts, send and receive money, and apply for cards.",
    image: "/services/neo-banking.webp", // 33446270
    alt: "A smiling woman in a colourful sari looking at her phone",
  },
};

export default function Services() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const swipeStart = useRef<number | null>(null);
  const count = services.length;

  const show = (index: number) => {
    const next = (index + count) % count;
    setActive(next);
    // On small screens the tabs scroll sideways, so keep the chosen one in view.
    tabs.current[next]?.scrollIntoView({ block: "nearest", inline: "center" });
    return next;
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: count - 1 }[
      event.key
    ];
    if (next === undefined) return;
    event.preventDefault();
    tabs.current[show(next)]?.focus({ preventScroll: true });
  };

  return (
    <section
      aria-labelledby="services-title"
      className="overflow-clip rounded-[2.5rem] bg-white py-20 lg:rounded-[4rem] lg:py-28"
    >
      <div className="px-5 text-center sm:px-8">
        <h2
          id="services-title"
          className="text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
        >
          60+ services from <em className="text-navy/75">one app</em>
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-balance text-ink/80">
          Serve your customers from your own shop and earn a commission on every service.
        </p>

        <div
          role="tablist"
          aria-labelledby="services-title"
          onKeyDown={onKeyDown}
          className="mx-auto mt-10 flex w-fit max-w-full overflow-x-auto rounded-full border border-ink/10 p-1.5 [scrollbar-width:none] lg:mt-14"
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
              onClick={() => show(index)}
              className={`${pill} shrink-0 cursor-pointer focus-visible:-outline-offset-3 ${index === active ? "bg-ink text-white" : "hover:bg-cream"}`}
            >
              {service.title}
            </button>
          ))}
        </div>
      </div>

      {/* The cards share one grid cell and move sideways from there. The cards beside
          the active one sit lower. They are inert, so a click on one lands on this
          element. */}
      <div
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          show(event.clientX < window.innerWidth / 2 ? active - 1 : active + 1);
        }}
        onPointerDown={(event) => {
          swipeStart.current = event.pointerType === "mouse" ? null : event.clientX;
        }}
        onPointerUp={(event) => {
          if (swipeStart.current === null) return;
          const moved = event.clientX - swipeStart.current;
          if (Math.abs(moved) > 50) show(moved > 0 ? active - 1 : active + 1);
          swipeStart.current = null;
        }}
        className="mt-8 grid cursor-pointer touch-pan-y justify-center gap-0 [--card:calc(100vw-2.5rem)] [--drop:0rem] [--gap:0.75rem] sm:[--card:calc(100vw-4rem)] lg:mt-14 lg:pb-28 lg:[--card:min(74vw,80rem)] lg:[--drop:7rem] lg:[--gap:1.75rem]"
      >
        {services.map((service, index) => {
          const { label, heading, text, image, alt } = details[service.title];
          // How many places the card is from the active one, going the shorter way round.
          const half = Math.floor(count / 2);
          const place = ((index - active + half + count) % count) - half;
          const isActive = place === 0;
          return (
            <div
              key={service.title}
              role="tabpanel"
              id={`service-panel-${index}`}
              aria-labelledby={`service-tab-${index}`}
              inert={!isActive}
              style={{
                translate: `calc(${place} * (var(--card) + var(--gap))) ${isActive ? "0" : "var(--drop)"}`,
              }}
              className={`flex w-(--card) cursor-auto flex-col rounded-[2rem] bg-cream p-3 transition-[translate,opacity] duration-600 ease-out [grid-area:1/1] motion-reduce:transition-none lg:grid lg:grid-cols-2 lg:rounded-[2.5rem] lg:p-5 ${Math.abs(place) > 1 ? "opacity-0" : ""}`}
            >
              <Image
                src={image}
                alt={alt}
                width={1430}
                height={1300}
                sizes="(min-width: 64rem) 37vw, 100vw"
                draggable={false}
                className="aspect-[1.25] w-full rounded-[1.4rem] object-cover sm:aspect-[1.8] lg:order-2 lg:aspect-[1.1] lg:rounded-[1.6rem]"
              />
              <div className="flex flex-col items-start justify-center px-4 py-7 sm:px-7 lg:px-10 xl:px-14">
                <p className="text-ink/75">{label}</p>
                <h3 className="mt-4 max-w-md text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.14] font-medium tracking-[-0.03em] text-balance">
                  {heading}
                </h3>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/80">{text}</p>
                <Link
                  href={service.href}
                  className="group mt-6 inline-flex min-h-11 items-center gap-3.5 font-semibold"
                >
                  <span className="grid size-8 place-items-center rounded-full bg-ink text-white transition-colors group-hover:bg-orange group-hover:text-ink">
                    <svg
                      viewBox="0 0 12 12"
                      aria-hidden="true"
                      className="size-3 fill-none stroke-current stroke-2"
                    >
                      <path d="m4 1.5 4.5 4.5L4 10.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  Learn more
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
