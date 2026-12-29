"use client";

import { useEffect, useRef } from "react";
import { showFingerprint } from "./fingerprint-scene";

export default function Fingerprint() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stop = new AbortController();
    showFingerprint(canvas.current!, stop.signal);
    return () => stop.abort();
  }, []);

  return (
    <canvas
      ref={canvas}
      role="img"
      aria-label="A fingerprint being scanned"
      className="absolute -top-[12%] -left-[12%] size-[124%] max-w-none cursor-grab touch-pan-y active:cursor-grabbing"
    />
  );
}
