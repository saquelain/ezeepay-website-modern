"use client";

import { useEffect, useRef, useState } from "react";

/** Swaps the last words of a headline every 2 seconds. Screen readers get the first words only. */
export default function RotatingWords({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const items = useRef<(HTMLSpanElement | null)[]>([]);
  const [width, setWidth] = useState<string>();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % words.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [words.length]);

  // The box takes the width of the current words, so the headline stays centred.
  // It is set in em to keep fitting when the font size changes with the screen.
  useEffect(() => {
    const item = items.current[index];
    if (!item) return;
    const observer = new ResizeObserver(() =>
      setWidth(`${item.offsetWidth / parseFloat(getComputedStyle(item).fontSize)}em`),
    );
    observer.observe(item);
    return () => observer.disconnect();
  }, [index]);

  return (
    <em
      style={{ width }}
      className="relative inline-block text-left text-navy/75 transition-[width] duration-500 ease-out motion-reduce:transition-none"
    >
      <span className="sr-only">{words[0]}</span>
      {words.map((word, i) => {
        const isPrevious = i === (index - 1 + words.length) % words.length;
        return (
          <span
            key={word}
            ref={(element) => {
              items.current[i] = element;
            }}
            aria-hidden="true"
            className={`top-0 left-0 inline-block transition-[translate,opacity] ease-out motion-reduce:transition-none ${i === 0 ? "relative" : "absolute"} ${i === index ? "delay-150 duration-400" : `opacity-0 duration-200 ${isPrevious ? "-translate-y-[0.45em]" : "translate-y-[0.45em]"}`}`}
          >
            {word}
          </span>
        );
      })}
    </em>
  );
}
