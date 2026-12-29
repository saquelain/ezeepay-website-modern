"use client";

import { useEffect, useRef } from "react";
import { showDots } from "./dot-scene";
import { fingerprint, network, percent, rupee, shop } from "./dot-shapes";

const shapes = { fingerprint, network, percent, rupee, shop };

type Props = { shape: keyof typeof shapes; label: string };

/** Fills its positioned parent, with some room around it for flying dots. */
export default function DotCanvas({ shape, label }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const stop = new AbortController();

    // Building a shape takes a moment, so wait until it is about to be seen.
    const near = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        const dots = await shapes[shape](getComputedStyle(canvas).fontFamily);
        if (!stop.signal.aborted) showDots(canvas, dots, stop.signal);
      },
      { rootMargin: "300px" },
    );
    near.observe(canvas);

    return () => {
      near.disconnect();
      stop.abort();
    };
  }, [shape]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={label}
      className="absolute -top-[12%] -left-[12%] size-[124%] max-w-none cursor-grab touch-pan-y active:cursor-grabbing"
    />
  );
}
