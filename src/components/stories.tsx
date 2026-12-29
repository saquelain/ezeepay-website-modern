"use client";

import { useState } from "react";

// Taken from the testimonials on the previous EzeePay website.
const stories = [
  {
    quote:
      "With AePS and Utility Payment services, the money in my galla is being utilized and cash is managed. Around 100-120 customers come to me daily for AePS.",
    name: "Vimal Kumar",
    place: "Uttarakhand",
  },
  {
    quote: "The best part is that cashflow is seamless and commissions are deposited instantly.",
    name: "Swapnil",
    place: "Madhya Pradesh",
  },
  {
    quote:
      "The cashflow is amazing and the commissions add up to a handsome amount of income each month.",
    name: "Rajesh",
    place: "Patna",
  },
  {
    quote: "It feels great to be connected with such an amazing organization.",
    name: "Vishnu",
    place: "Bihar",
  },
];

const arrows = [
  { label: "Previous story", step: -1, path: "M17 10H3m5.5-5.5L3 10l5.5 5.5" },
  { label: "Next story", step: 1, path: "M3 10h14m-5.5-5.5L17 10l-5.5 5.5" },
];

export default function Stories() {
  const [active, setActive] = useState(0);

  return (
    <section
      aria-labelledby="stories-title"
      className="rounded-[2.5rem] bg-white px-5 py-20 sm:px-8 lg:rounded-[4rem] lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between gap-6">
          <h2 id="stories-title" className="text-xl font-medium sm:text-2xl">
            What our agents say
          </h2>
          <div className="flex gap-2">
            {arrows.map((arrow) => (
              <button
                key={arrow.label}
                type="button"
                aria-label={arrow.label}
                onClick={() => setActive((active + arrow.step + stories.length) % stories.length)}
                className="grid size-12 cursor-pointer place-items-center rounded-full border-[1.5px] border-ink transition-colors hover:bg-ink hover:text-white"
              >
                <svg
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                  className="size-5 fill-none stroke-current stroke-[1.75]"
                >
                  <path d={arrow.path} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            ))}
          </div>
        </div>

        {/* The stories share one grid cell, so the page does not jump between them. */}
        <div aria-live="polite" className="mt-10 grid lg:mt-14">
          {stories.map((story, index) => (
            <figure
              key={story.name}
              className={`[grid-area:1/1] transition-opacity duration-300 motion-reduce:transition-none ${index === active ? "" : "invisible opacity-0"}`}
            >
              <blockquote className="max-w-5xl text-[clamp(1.6rem,3.6vw,3.25rem)] leading-[1.2] font-medium tracking-[-0.025em] text-pretty">
                “{story.quote}”
              </blockquote>
              <figcaption className="mt-8 text-lg">
                <span className="font-semibold">{story.name}</span>, {story.place}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
