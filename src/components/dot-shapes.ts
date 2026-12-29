export type DotShape = {
  /** COUNT dots, laid out as in the attributes list in dot-scene.ts. */
  dots: Float32Array;
  yaw: number;
  pitch: number;
  /** How strongly a scan line shows on the shape, from 0 to 1. */
  scan: number;
};

/** Every shape has the same number of dots, so that one can turn into another. */
export const COUNT = 22000;
/** Position (3), size (1), colour (3), random offset (1), drift (3). */
export const FLOATS_PER_DOT = 11;

const NAVY = [0.188, 0.196, 0.537];
const INK = [0.078, 0.082, 0.247];
const ORANGE = [0.992, 0.38, 0.004];

// The size of the fingerprint.
const WIDTH = 0.82;
const HEIGHT = 1.12;

// A dot keeps its random offset in every shape, so its movement never jumps.
const seeds = Float32Array.from({ length: COUNT }, () => Math.random());

const mix = (from: number[], to: number[], amount: number) =>
  from.map((value, channel) => value + (to[channel] - value) * amount);
const pick = <T,>(options: T[]) => options[Math.floor(Math.random() * options.length)];
const spread = (amount: number) => (Math.random() - 0.5) * 2 * amount;

function collect() {
  const dots: number[] = [];
  const add = (position: number[], tint: number[], size: number, drift = [0, 0, 0]) => {
    const seed = seeds[dots.length / FLOATS_PER_DOT];
    dots.push(...position, size, ...tint, seed, ...drift);
  };
  return { dots, add };
}

/** A fingerprint with an orange scan line. */
export function fingerprint(): DotShape {
  const { dots, add } = collect();

  // Scatter dots over an oval and keep the ones that land on a ridge.
  while (dots.length < (COUNT - 420) * FLOATS_PER_DOT) {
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
  return { dots: new Float32Array(dots), yaw: -0.45, pitch: 0.08, scan: 1 };
}

const insideRounded = (x: number, y: number, halfWidth: number, halfHeight: number, r: number) =>
  Math.hypot(
    Math.max(Math.abs(x) - halfWidth + r, 0),
    Math.max(Math.abs(y) - halfHeight + r, 0),
  ) <= r;

/** A phone with a screen full of app icons. */
export function phone(): DotShape {
  const { dots, add } = collect();
  const halfWidth = 0.56;
  const halfHeight = 1.12;
  const corner = 0.17;

  for (let i = 0; i < COUNT; i++) {
    const part = Math.random();
    if (part < 0.03) {
      const side = pick([-1, 1]);
      add([side * halfWidth, spread(halfHeight), 0], pick([ORANGE, NAVY]), 4 + Math.random() * 7, [
        side * (0.3 + Math.random() * 0.4),
        spread(0.4),
        spread(0.3),
      ]);
    } else if (part < 0.34) {
      // The frame: a point on the edge, found by walking out from the centre.
      const angle = Math.random() * Math.PI * 2;
      const [dx, dy] = [Math.cos(angle) * 0.5, Math.sin(angle)];
      let far = 0.5;
      while (insideRounded(dx * far, dy * far, halfWidth, halfHeight, corner)) far += 0.004;
      add([dx * far, dy * far, spread(0.09)], mix(NAVY, INK, Math.random()), 6);
    } else if (part < 0.5) {
      // A light dusting over the screen.
      const [x, y] = [spread(halfWidth), spread(halfHeight)];
      const inside = insideRounded(x, y, halfWidth, halfHeight, corner);
      add(inside ? [x, y, 0.08] : [x * 0.8, y * 0.8, 0.08], NAVY, 3.5);
    } else if (part < 0.94) {
      // Four rows of three icons that float just above the screen.
      const column = Math.floor(Math.random() * 3);
      const row = Math.floor(Math.random() * 4);
      let [x, y] = [1, 1];
      while (!insideRounded(x, y, 0.125, 0.125, 0.045)) [x, y] = [spread(0.125), spread(0.125)];
      const tint = (column + row * 2) % 3 === 0 ? ORANGE : NAVY;
      add([(column - 1) * 0.33 + x, 0.6 - row * 0.36 + y, 0.2 + spread(0.015)], tint, 5.5);
    } else if (part < 0.97) {
      add([spread(0.14), 0.96 + spread(0.025), 0.1], INK, 5);
    } else {
      add([spread(0.2), -0.98 + spread(0.012), 0.1], INK, 5);
    }
  }
  return { dots: new Float32Array(dots), yaw: -0.5, pitch: 0.12, scan: 0 };
}

export const shapes = { fingerprint, phone };
export type ShapeName = keyof typeof shapes;
