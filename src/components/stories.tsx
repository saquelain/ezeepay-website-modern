"use client";

import { useEffect, useRef, useState } from "react";

// Taken from the testimonials on the previous EzeePay website. They came without photos,
// so none are shown: a stock photo would pass someone else off as the agent.
const stories = [
  {
    quote:
      "With AePS and Utility Payment services, the money in my galla is being utilized and cash is managed. Around 100-120 customers come to me daily for AePS.",
    name: "Vimal Kumar",
    place: "Uttarakhand",
    tile: "bg-[#ff9f63]",
  },
  {
    quote: "The best part is that cashflow is seamless and commissions are deposited instantly.",
    name: "Swapnil",
    place: "Madhya Pradesh",
    tile: "bg-navy text-peach",
  },
  {
    quote:
      "The cashflow is amazing and the commissions add up to a handsome amount of income each month.",
    name: "Rajesh",
    place: "Patna",
    tile: "bg-[#ffd0b0]",
  },
  {
    quote: "It feels great to be connected with such an amazing organization.",
    name: "Vishnu",
    place: "Bihar",
    tile: "bg-[#c9caee]",
  },
];

export default function Stories() {
  const [active, setActive] = useState(0);
  // The stories change on their own until the visitor picks one.
  const [picked, setPicked] = useState(false);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.4,
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-labelledby="stories-title" className="bg-cream px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <h2
          id="stories-title"
          className="text-center text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
        >
          What our <em className="text-navy/75">agents say</em>
        </h2>
        <p className="mx-auto mt-5 max-w-[41rem] text-center text-lg leading-relaxed text-ink/80">
          Shop owners across India use EzeePay at their counter every day. Here is what some of them
          told us about their customers, their cash and the commission they earn from EzeePay.
        </p>

        <div
          ref={box}
          onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-[1fr_24rem] lg:gap-14"
        >
          {/* The stories share one grid cell, so the page does not jump between them. */}
          <div
            aria-live={picked ? "polite" : "off"}
            className={`grid rounded-md transition-colors duration-500 motion-reduce:transition-none ${stories[active].tile}`}
          >
            {stories.map((story, index) => (
              <figure
                key={story.name}
                className={`flex flex-col p-7 transition-[opacity,visibility] [grid-area:1/1] motion-reduce:transition-none sm:p-10 lg:min-h-[30rem] lg:p-14 ${index === active ? "delay-200 duration-400" : "invisible opacity-0 duration-200"}`}
              >
                <span className="grid size-11 place-items-center rounded-md bg-ink text-[#ff9a5c]">
                  <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5 fill-current">
                    <path d="M8.5 4C4.9 5.3 2.5 8 2.5 11.7c0 2.5 1.4 4.3 3.5 4.3a3 3 0 0 0 .4-6c-.5 0-.9.1-1.2.2.4-1.9 1.9-3.5 4-4.5zM17.5 4c-3.600 1.3-6 4-6 7.7 0 2.5 1.4 4.3 3.5 4.3a3 3 0 0 0 .4-6c-.5 0-.9.1-1.2.2.4-1.9 1.9-3.5 4-4.5z" />
                  </svg>
                </span>
                <blockquote className="mt-7 mb-12 max-w-3xl text-[clamp(1.5rem,3vw,2.75rem)] leading-[1.22] font-medium tracking-[-0.025em] text-pretty">
                  “{story.quote}”
                </blockquote>
                <figcaption className="mt-auto text-lg">
                  <span className="font-semibold">{story.name}</span>, {story.place}
                </figcaption>
              </figure>
            ))}
          </div>

          <ul className="grid grid-cols-2 gap-x-5 lg:grid-cols-1">
            {stories.map((story, index) => {
              const isActive = index === active;
              return (
                <li key={story.name} className="relative grid border-t border-ink/20">
                  {isActive && (
                    <span
                      aria-hidden="true"
                      onAnimationEnd={() => setActive((index + 1) % stories.length)}
                      style={{ animationPlayState: held || !inView ? "paused" : "running" }}
                      className={`absolute inset-x-0 -top-px h-0.5 bg-orange ${picked ? "" : "story-line"}`}
                    />
                  )}
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setActive(index);
                      setPicked(true);
                    }}
                    onFocus={(event) =>
                      event.currentTarget.matches(":focus-visible") && setHeld(true)
                    }
                    onBlur={() => setHeld(false)}
                    className={`flex cursor-pointer flex-col justify-center py-4 text-left transition-colors hover:text-ink lg:py-5 ${isActive ? "text-ink" : "text-ink/65"}`}
                  >
                    <span className="text-xl font-medium tracking-[-0.02em] lg:text-2xl">
                      {story.name}
                    </span>
                    <span className="mt-1">{story.place}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
