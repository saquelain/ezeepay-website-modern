"use client";

import { useEffect, useRef } from "react";
import { showDots } from "./dot-scene";

/**
 * One cloud of dots for the whole page. It sits above the section backgrounds and
 * below their content, and moves between the page's DotStop elements.
 */
export default function DotCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stop = new AbortController();
    const stops = document.querySelectorAll<HTMLElement>("[data-shape]");
    showDots(ref.current!, [...stops], stop.signal);
    return () => stop.abort();
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[1] h-lvh w-full"
    />
  );
}
