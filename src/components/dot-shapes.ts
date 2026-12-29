export type DotShape = {
  /** Per dot: position (3), colour (3), drift (3), size (1), random offset (1). */
  dots: Float32Array;
  yaw: number;
  pitch: number;
  /** Whether a scan line moves over the shape. */
  scan: boolean;
  /** The colour of the scan line and of scattered dots. */
  accent: number[];
};

const NAVY = [0.188, 0.196, 0.537];
const INK = [0.078, 0.082, 0.247];
const ORANGE = [0.992, 0.38, 0.004];
const PEACH = [1, 0.863, 0.773];

// The size of the fingerprint.
const WIDTH = 0.82;
const HEIGHT = 1.12;

const mix = (from: number[], to: number[], amount: number) =>
  from.map((value, channel) => value + (to[channel] - value) * amount);

function collect() {
  const dots: number[] = [];
  const add = (position: number[], tint: number[], size: number, drift = [0, 0, 0]) =>
    dots.push(...position, ...tint, ...drift, size, Math.random());
  return { dots, add };
}

/** A fingerprint with an orange scan line. */
export function fingerprint(): DotShape {
  const { dots, add } = collect();

  // Scatter dots over an oval and keep the ones that land on a ridge.
  for (let i = 0; i < 90000; i++) {
    const x = (Math.random() * 2 - 1) * WIDTH;
    const y = (Math.random() * 2 - 1) * HEIGHT;
    const edge = (x / WIDTH) ** 2 + (y / HEIGHT) ** 2;
    if (edge > 1) continue;

    const fromCentre = y + 0.12;
    const loop =
      fromCentre > 0
        ? Math.hypot(x * 1.12, fromCentre * 0.82)
        : Math.hypot(x * 1.12, fromCentre * 0.3) - 0.1 * fromCentre * Math.cos(x * 2);
    const ridge = Math.cos(
      loop * 62 + 1.6 * Math.sin(x * 3.1 + y * 2.2) + 0.8 * Math.sin(y * 6 - x * 2),
    );
    const isGap = Math.sin(x * 23 + y * 9) * Math.sin(y * 17 - x * 5) > 0.86;
    if (ridge < 0.52 || isGap) continue;

    const tint = mix(NAVY, INK, edge);
    add([x, y, 0.42 * Math.sqrt(1 - edge) - 0.2], tint, (1 - edge * 0.45) * 9);
  }

  for (let i = 0; i < 420; i++) {
    const angle = Math.random() * Math.PI * 2;
    const x = Math.cos(angle) * WIDTH;
    const y = Math.sin(angle) * HEIGHT;
    add([x, y, -0.2], Math.random() < 0.6 ? ORANGE : NAVY, 5 + Math.random() * 7, [
      x * 0.5,
      y * 0.4,
      0.3,
    ]);
  }
  return { dots: new Float32Array(dots), yaw: -0.45, pitch: 0.08, scan: true, accent: ORANGE };
}

/** A solid rupee sign built from layers of dots, made to sit on a dark panel. */
export async function rupee(fontFamily: string): Promise<DotShape> {
  const { dots, add } = collect();
  const shape = { yaw: -0.5, pitch: 0.1, scan: false, accent: PEACH };
  // Load only the first family: the generated fallback after it is a local Arial,
  // and loading fails on devices that do not have it.
  const font = `600 400px ${fontFamily.split(",")[0]}, sans-serif`;
  await document.fonts.load(font, "₹").catch(() => {});

  // Draw the sign once as a flat picture, then read its pixels.
  const size = 420;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return { dots: new Float32Array(), ...shape };
  context.font = font;
  context.textAlign = "center";
  const { actualBoundingBoxAscent: above, actualBoundingBoxDescent: below } =
    context.measureText("₹");
  context.fillText("₹", size / 2, size / 2 + (above - below) / 2);
  const pixels = context.getImageData(0, 0, size, size).data;
  const isInk = (x: number, y: number) => pixels[(y * size + x) * 4 + 3] > 127;

  const scale = 2 / (above + below);
  const place = (x: number, y: number) => [(x - size / 2) * scale, (size / 2 - y) * scale];
  const outline: number[][] = [];
  for (let y = 1; y < size - 1; y++) {
    for (let x = 1; x < size - 1; x++) {
      const inside = isInk(x - 1, y) && isInk(x + 1, y) && isInk(x, y - 1) && isInk(x, y + 1);
      if (isInk(x, y) && !inside) outline.push(place(x, y));
      // Fine lines fill the front, so the sign is easy to read.
      if (isInk(x, y) && y % 6 === 0 && x % 2 === 0) add([...place(x, y), 0.34], ORANGE, 6.5);
    }
  }

  const layers = 24;
  for (let layer = 0; layer < layers; layer++) {
    const depth = layer / (layers - 1);
    const tint = mix(ORANGE, PEACH, Math.min(depth * 1.6, 1));
    for (let i = layer % 2; i < outline.length; i += 2) {
      add([...outline[i], 0.34 - depth * 0.72], tint, 8 - 3 * depth);
    }
  }

  for (let i = 0; i < 700; i++) {
    const start = outline[Math.floor(Math.random() * outline.length)];
    add([...start, -0.35], Math.random() < 0.4 ? ORANGE : PEACH, 4 + Math.random() * 7, [
      0.4 + Math.random() * 0.7,
      (Math.random() - 0.35) * 0.8,
      -0.4,
    ]);
  }
  return { dots: new Float32Array(dots), ...shape };
}
