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
const CREAM = [1, 0.965, 0.941];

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

type Look = {
  yaw: number;
  front: number[];
  side: number[];
  accent: number[];
  /** Lays the front out in lines this many pixels apart. */
  lines?: number;
};

const PICTURE = 420;

/** Turns a flat picture, drawn in black, into a solid shape built from layers of dots. */
function extrude(draw: (context: CanvasRenderingContext2D) => void, look: Look): DotShape {
  const { dots, add } = collect();
  const { front, side, accent, yaw, lines = 6 } = look;
  const shape = { yaw, pitch: 0.1, scan: false, accent };

  // Draw the picture once, then read its pixels.
  const size = PICTURE;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return { dots: new Float32Array(), ...shape };
  draw(context);
  const pixels = context.getImageData(0, 0, size, size).data;
  const isInk = (x: number, y: number) => pixels[(y * size + x) * 4 + 3] > 127;

  const scale = 2 / 300;
  const place = (x: number, y: number) => [(x - size / 2) * scale, (size / 2 - y) * scale];
  const outline: number[][] = [];
  for (let y = 1; y < size - 1; y++) {
    for (let x = 1; x < size - 1; x++) {
      const inside = isInk(x - 1, y) && isInk(x + 1, y) && isInk(x, y - 1) && isInk(x, y + 1);
      if (isInk(x, y) && !inside) outline.push(place(x, y));
      // Fine lines fill the front, so the sign is easy to read.
      if (isInk(x, y) && y % lines === 0 && x % 2 === 0) add([...place(x, y), 0.34], front, 6.5);
    }
  }

  const layers = 24;
  for (let layer = 0; layer < layers; layer++) {
    const depth = layer / (layers - 1);
    const tint = mix(front, side, Math.min(depth * 1.6, 1));
    for (let i = layer % 2; i < outline.length; i += 2) {
      add([...outline[i], 0.34 - depth * 0.72], tint, 8 - 3 * depth);
    }
  }

  for (let i = 0; i < 700; i++) {
    const start = outline[Math.floor(Math.random() * outline.length)];
    add([...start, -0.35], Math.random() < 0.4 ? front : side, 4 + Math.random() * 7, [
      0.4 + Math.random() * 0.7,
      (Math.random() - 0.35) * 0.8,
      -0.4,
    ]);
  }
  return { dots: new Float32Array(dots), ...shape };
}

async function sign(text: string, fontFamily: string, look: Look) {
  // Load only the first family: the generated fallback after it is a local Arial,
  // and loading fails on devices that do not have it.
  const family = `${fontFamily.split(",")[0]}, sans-serif`;
  await document.fonts.load(`600 400px ${family}`, text).catch(() => {});

  return extrude((context) => {
    // Make every sign 300 pixels tall and centre it.
    context.font = `600 400px ${family}`;
    const full = context.measureText(text);
    const fontSize = (400 * 300) / (full.actualBoundingBoxAscent + full.actualBoundingBoxDescent);
    context.font = `600 ${fontSize}px ${family}`;
    context.textAlign = "center";
    const { actualBoundingBoxAscent: above, actualBoundingBoxDescent: below } =
      context.measureText(text);
    context.fillText(text, PICTURE / 2, PICTURE / 2 + (above - below) / 2);
  }, look);
}

/** Made to sit on a dark panel. */
export const rupee = (fontFamily: string) =>
  sign("₹", fontFamily, { yaw: -0.5, front: ORANGE, side: PEACH, accent: PEACH });

/** Made to sit on an orange panel. */
export const percent = (fontFamily: string) =>
  sign("%", fontFamily, { yaw: -0.45, front: INK, side: CREAM, accent: CREAM });

/** A shop front with a striped awning, made to sit on a light panel. */
export function shop(): DotShape {
  const draw = (context: CanvasRenderingContext2D) => {
    // The walls, with a door and a counter window cut out.
    context.fillRect(82, 170, 256, 180);
    context.clearRect(104, 232, 122, 72);
    context.clearRect(250, 232, 66, 118);
    // The awning: a sloped top that ends in rounded flaps.
    context.beginPath();
    context.moveTo(96, 70);
    context.lineTo(324, 70);
    context.lineTo(360, 176);
    context.lineTo(60, 176);
    context.fill();
    for (let flap = 0; flap < 5; flap++) {
      context.beginPath();
      context.arc(90 + flap * 60, 176, 30, 0, Math.PI);
      context.fill();
    }
    // Thin gaps between the stripes.
    context.globalCompositeOperation = "destination-out";
    context.lineWidth = 7;
    for (let gap = 1; gap < 5; gap++) {
      context.beginPath();
      context.moveTo(96 + gap * 45.6, 62);
      context.lineTo(60 + gap * 60, 178);
      context.stroke();
    }
  };
  return extrude(draw, { yaw: -0.5, front: NAVY, side: ORANGE, accent: ORANGE });
}

/** A globe of dots with bright points joined by arcs, made to sit on a dark panel. */
export function network(): DotShape {
  const { dots, add } = collect();
  const radius = 0.98;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const onGlobe = (index: number, count: number) => {
    const y = 1 - (2 * (index + 0.5)) / count;
    const ring = Math.sqrt(1 - y * y);
    return [Math.cos(index * golden) * ring, y, Math.sin(index * golden) * ring];
  };

  for (let i = 0; i < 5200; i++) {
    const point = onGlobe(i, 5200);
    const back = Math.max(0, -point[2]);
    add(point.map((value) => value * radius), mix(PEACH, NAVY, 0.25 + back * 0.6), 5.5);
  }

  const places = Array.from({ length: 34 }, (_, i) => onGlobe(i, 34));
  places.forEach((from, i) => {
    for (let dot = 0; dot < 70; dot++) {
      const spread = [0, 0, 0].map(() => (Math.random() - 0.5) * 0.09);
      add(from.map((value, axis) => value * radius * 1.01 + spread[axis]), ORANGE, 7);
    }
    // Join each place to two of its neighbours with an arc above the surface.
    for (const to of [places[i + 3], places[i + 5]]) {
      if (!to) continue;
      const steps = 110;
      for (let step = 0; step <= steps; step++) {
        const at = mix(from, to, step / steps);
        const height = radius * (1.01 + 0.16 * Math.sin((step / steps) * Math.PI));
        const length = Math.hypot(...at);
        add(at.map((value) => (value / length) * height), ORANGE, 4.5);
      }
    }
  });
  return { dots: new Float32Array(dots), yaw: -0.45, pitch: 0.25, scan: false, accent: ORANGE };
}
