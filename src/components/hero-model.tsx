"use client";

import { useEffect, useRef, useState } from "react";
import type { ModelName } from "./model-scene";

export default function HeroModel({ name, label }: { name: ModelName; label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stop = new AbortController();
    // Three.js is large, so it loads after the page text is already visible.
    import("./model-scene")
      .then(({ showModel }) =>
        showModel(canvas.current!, `/models/${name}.glb`, name, stop.signal),
      )
      .then(() => {
        if (!stop.signal.aborted) setReady(true);
      })
      .catch((error) => console.warn("The hero model could not be shown.", error));
    return () => stop.abort();
  }, [name]);

  return (
    <canvas
      ref={canvas}
      role="img"
      aria-label={label}
      className={`absolute -top-[8%] -left-[8%] size-[116%] max-w-none cursor-grab touch-pan-y transition-opacity duration-700 active:cursor-grabbing motion-reduce:transition-none ${ready ? "opacity-100" : "opacity-0"}`}
    />
  );
}
