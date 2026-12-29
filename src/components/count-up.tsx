"use client";

import { useEffect, useRef } from "react";

/** Counts up to a number the first time it comes into view. */
export default function CountUp({ value, unit = "" }: { value: number; unit?: string }) {
  const shown = useRef<HTMLSpanElement>(null);
  const final = value.toLocaleString("en-IN") + unit;

  useEffect(() => {
    const element = shown.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen when the page opened: leave it as it is.
    if (element.getBoundingClientRect().top < innerHeight) return;

    // Small numbers need a decimal on the way, or they would jump.
    const digits = value < 100 ? 1 : 0;
    const show = (part: number) => {
      const current = (value * part).toLocaleString("en-IN", {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      });
      element.textContent = part === 1 ? final : current + unit;
    };
    show(0);

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const time = Math.min(Math.max(now - start, 0) / 1600, 1);
          show(1 - (1 - time) ** 3);
          if (time < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.textContent = final;
    };
  }, [value, unit, final]);

  return (
    <>
      <span className="sr-only">{final}</span>
      <span ref={shown} aria-hidden="true" className="tabular-nums">
        {final}
      </span>
    </>
  );
}
