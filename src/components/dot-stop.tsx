import type { ShapeName } from "./dot-shapes";

/** An empty space that the cloud of dots fills with the given shape. */
export default function DotStop({ shape, className }: { shape: ShapeName; className: string }) {
  return (
    <div
      data-shape={shape}
      aria-hidden="true"
      className={`cursor-grab touch-pan-y select-none active:cursor-grabbing ${className}`}
    />
  );
}
