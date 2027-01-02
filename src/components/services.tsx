"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import ArrowLink from "./arrow-link";
import RotatingWords from "./rotating-words";
import { services } from "./nav-links";
import { pill } from "./button-styles";

// The photos are free stock photos from pexels.com, cut out and placed on the site's
// orange, navy, peach and lavender. The number is the photo's id there.
const details: Record<
  string,
  { label: string; heading: string; text: string; image: string; alt: string }
> = {
  Banking: {
    label: "AePS and Micro ATM",
    heading: "Turn your shop into a mini bank",
    text: "Offer cash withdrawal, cash deposit, balance enquiry, mini statements, Aadhaar Pay and loans, without a trip to the bank.",
    image: "/services/rupee-notes.webp", // 4427643
    alt: "A man counting rupee notes",
  },
  "Recharge and Bills": {
    label: "Mobile, DTH, OTT and BBPS",
    heading: "Pay every bill at your counter",
    text: "Pay electricity, postpaid and other bills for your customers, and recharge their phones.",
    image: "/services/phone-call.webp", // 4307713
    alt: "A smiling man in a turban talking on his phone",
  },
  Insurance: {
    label: "Health, motor, shop and device",
    heading: "Insure what matters to your customers",
    text: "Offer cover for their health, vehicles, shops and devices, all from one place.",
    image: "/services/family.webp", // 28643692
    alt: "Parents playing with their baby",
  },
  Travel: {
    label: "IRCTC, flight, bus and hotel",
    heading: "Book every trip from your shop",
    text: "Book trains, flights, buses and hotels for your customers.",
    image: "/services/suitcase.webp", // 8276908
    alt: "A traveller pulling a blue suitcase",
  },
  "E-Governance": {
    label: "PAN, ITR, GST and MSME",
    heading: "Help with government paperwork",
    text: "File returns and complete PAN, GST and MSME applications for people and businesses.",
    image: "/services/laptop.webp", // 7752846
    alt: "A man sitting at a desk with his laptop",
  },
  "Neo Banking": {
    label: "Accounts, cards, UPI and loans",
    heading: "Open bank accounts digitally",
    text: "Help customers open accounts, send and receive money, and apply for cards.",
    image: "/services/phone-sari.webp", // 33446270
    alt: "A smiling woman in a colourful sari looking at her phone",
  },
};

export default function Services() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  // True when a link asked for one service, so the cards stay on it.
  const [asked, setAsked] = useState(false);
  // Where the dark pill behind the active tab sits. Null until it has been measured.
  const [marker, setMarker] = useState<{ x: number; width: number } | null>(null);
  const section = useRef<HTMLElement>(null);
  const tabList = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const swipeStart = useRef<number | null>(null);
  const count = services.length;

  const show = (index: number) => {
    const next = (index + count) % count;
    setActive(next);
    return next;
  };

  useEffect(() => {
    const list = tabList.current;
    const tab = tabs.current[active];
    if (!list || !tab) return;
    const measure = () => setMarker({ x: tab.offsetLeft, width: tab.offsetWidth });
    const observer = new ResizeObserver(measure);
    observer.observe(tab);
    observer.observe(list);
    // On small screens the tabs scroll sideways, so keep the chosen one in view.
    // This scrolls only the list, never the page.
    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
    return () => observer.disconnect();
  }, [active]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.3,
    });
    if (section.current) observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  // Links such as /#travel open that service.
  useEffect(() => {
    const open = () => {
      const index = services.findIndex(({ href }) => href === `/${window.location.hash}`);
      if (index < 0) return;
      setActive(index);
      setAsked(true);
      section.current?.scrollIntoView();
    };
    const frame = requestAnimationFrame(open);
    // The browser sends no hashchange when the same link is used again.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest("a");
      if (link?.hash && link.href === window.location.href) open();
    };
    window.addEventListener("hashchange", open);
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", open);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // Move on every 3 seconds. Any change of card starts the 3 seconds again.
  useEffect(() => {
    if (paused || asked || !inView || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (!document.hidden) setActive((active + 1) % count);
    }, 3000);
    return () => clearInterval(timer);
  }, [active, paused, asked, inView, count]);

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
      ref={section}
      aria-labelledby="services-title"
      // Someone moving through the section by keyboard needs it to hold still.
      onFocus={(event) => setPaused(event.target.matches(":focus-visible"))}
      onBlur={() => setPaused(false)}
      className="overflow-clip bg-white pt-10 pb-20 lg:pt-14 lg:pb-28"
    >
      <div className="px-5 text-center sm:px-8">
        <h2
          id="services-title"
          className="text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
        >
          60+ services{" "}
          {/* A fixed break, or the changing words would move the page on small screens. */}
          <br className="sm:hidden" />
          <span className="whitespace-nowrap">
            from <RotatingWords words={["one app", "your shop", "one login", "your phone"]} />
          </span>
        </h2>
        <p className="mx-auto mt-5 max-w-[41rem] text-lg leading-relaxed text-ink/80">
          Cash withdrawals, bill payments, insurance and travel bookings, all from your own shop
          counter. Your customers save a trip to the bank, and you earn a commission on every
          service.
        </p>

        <div
          ref={tabList}
          role="tablist"
          aria-labelledby="services-title"
          onKeyDown={onKeyDown}
          className="relative mx-auto mt-10 flex w-fit max-w-full overflow-x-auto rounded-full border border-ink/10 p-1.5 [scrollbar-width:none] lg:mt-14"
        >
          {marker && (
            <span
              aria-hidden="true"
              style={{ width: marker.width, translate: `${marker.x}px 0` }}
              className="absolute inset-y-1.5 left-0 rounded-full bg-ink transition-[translate,width] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none"
            />
          )}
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
              className={`${pill} relative shrink-0 cursor-pointer duration-300 focus-visible:-outline-offset-3 ${index === active ? `text-white ${marker ? "" : "bg-ink"}` : "hover:text-navy/75"}`}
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
              // Hold still while someone has the mouse on the card to read it.
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setPaused(true);
              }}
              onPointerLeave={() => setPaused(false)}
              style={{
                translate: `calc(${place} * (var(--card) + var(--gap))) ${isActive ? "0" : "var(--drop)"}`,
              }}
              className={`flex w-(--card) cursor-auto flex-col rounded-md bg-cream p-3 transition-[translate,opacity] duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] [grid-area:1/1] motion-reduce:transition-none lg:grid lg:grid-cols-2 lg:p-5 ${Math.abs(place) > 1 ? "opacity-0" : ""}`}
            >
              <Image
                src={image}
                alt={alt}
                width={1430}
                height={1300}
                sizes="(min-width: 64rem) 37vw, 100vw"
                draggable={false}
                className="aspect-[1.25] w-full rounded-sm object-cover object-[50%_25%] sm:aspect-[1.45] lg:order-2 lg:aspect-[1.1]"
              />
              <div className="flex flex-col items-start justify-center px-4 py-7 sm:px-7 lg:px-10 xl:px-14">
                <p className="text-ink/75">{label}</p>
                <h3 className="mt-4 max-w-md text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.14] font-medium tracking-[-0.03em] text-balance">
                  {heading}
                </h3>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/80">{text}</p>
                <ArrowLink href="/contact-us">Ask us about it</ArrowLink>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
