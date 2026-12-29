"use client";

import { useEffect, useRef } from "react";
import { showDots } from "./dot-scene";
import { fingerprint, rupee } from "./dot-shapes";

type Props = { shape: "fingerprint" | "rupee"; label: string };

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
        const dots =
          shape === "rupee" ? await rupee(getComputedStyle(canvas).fontFamily) : fingerprint();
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
