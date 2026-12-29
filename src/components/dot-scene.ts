import { COUNT, FLOATS_PER_DOT, shapes, type DotShape, type ShapeName } from "./dot-shapes";

const CAMERA_DISTANCE = 5.9;
const FOCAL_LENGTH = 4.011;

// How the dots scatter around the pointer.
const REACH = 0.5;
const PUSH = 34;
const SPRING = 9;
const DAMPING = 3.4;

// Below this width, shapes sit between the text instead of beside it.
const WIDE = 1024;

const attributes = [
  ["Place", 4],
  ["Tint", 4],
  ["Drift", 3],
] as const;

const vertexShader = `
// Each dot has a place and size, a colour and random offset, and a drift,
// both in the shape it comes from and in the shape it turns into.
attribute vec4 fromPlace, fromTint, toPlace, toTint;
attribute vec3 fromDrift, toDrift, offset;
uniform float time, pixelScale, scan, morph, fade;
const vec3 orange = vec3(0.992, 0.38, 0.004);
uniform vec2 turn, centre, extent;
varying vec3 colour;
varying float alpha;

void main() {
  float seed = fromTint.w;
  // Dots leave one after another, so the shape dissolves and forms again.
  float m = smoothstep(0.0, 1.0, clamp(morph * 1.6 - seed * 0.6, 0.0, 1.0));
  float flying = sin(m * 3.14159);
  vec3 p = mix(fromPlace.xyz, toPlace.xyz, m);
  float bend = flying * 1.6;
  p.xz = mat2(cos(bend), -sin(bend), sin(bend), cos(bend)) * p.xz;
  vec3 wild = vec3(sin(seed * 91.0), sin(seed * 57.0 + 2.0), sin(seed * 73.0 + 4.0));
  p += wild * flying * 0.38;

  // Loose dots fly off the edge, fade out and start again.
  float k = fract(time * (0.05 + 0.07 * seed) + seed * 7.0);
  float loose = mix(step(0.001, length(fromDrift)), step(0.001, length(toDrift)), m);
  p += mix(fromDrift, toDrift, m) * k;
  p += loose * k * 0.05 * vec3(sin(time + seed * 40.0), cos(time * 0.8 + seed * 30.0), sin(seed * 9.0 + time));
  alpha = fade * mix(1.0, smoothstep(0.0, 0.08, k) * (1.0 - k), loose);

  // The scan line lifts and colours the dots it passes.
  float distanceToScan = (p.y - sin(time * 0.9) * 1.15) * 7.0;
  float glow = scan * exp(-distanceToScan * distanceToScan);
  float scattered = min(length(offset) * 2.2, 1.0);
  colour = mix(mix(fromTint.rgb, toTint.rgb, m), orange, flying * 0.85);
  colour = mix(colour, orange, max(glow, scattered * step(0.45, seed)));
  p.z += glow * 0.09;
  p += offset;

  vec2 c = cos(turn), s = sin(turn);
  p = vec3(c.x * p.x + s.x * p.z, p.y, c.x * p.z - s.x * p.x);
  p = vec3(p.x, c.y * p.y - s.y * p.z, s.y * p.y + c.y * p.z);
  p.y += sin(time * 0.9) * 0.03;

  float depth = ${CAMERA_DISTANCE.toFixed(1)} - p.z;
  gl_Position = vec4(p.xy * ${FOCAL_LENGTH} * extent + centre * depth, 0.0, depth);
  float size = mix(fromPlace.w, toPlace.w, m);
  gl_PointSize = max(1.0, size * (1.0 + glow * 0.7) * pixelScale / depth);
}`;

const fragmentShader = `
precision mediump float;
varying vec3 colour;
varying float alpha;

void main() {
  float a = alpha * (1.0 - smoothstep(0.36, 0.5, length(gl_PointCoord - 0.5)));
  gl_FragColor = vec4(colour * a, a);
}`;

type Ray = { origin: number[]; direction: number[] };

/** Finds the line from the camera through the pointer, in the shape's own space. */
function pointerRay(x: number, y: number, yaw: number, pitch: number, lift: number): Ray {
  const unturn = ([px, py, pz]: number[]) => {
    const ry = Math.cos(pitch) * py + Math.sin(pitch) * pz;
    const rz = Math.cos(pitch) * pz - Math.sin(pitch) * py;
    return [Math.cos(yaw) * px - Math.sin(yaw) * rz, ry, Math.sin(yaw) * px + Math.cos(yaw) * rz];
  };
  const length = Math.hypot(x / FOCAL_LENGTH, y / FOCAL_LENGTH, 1);
  return {
    origin: unturn([0, -lift, CAMERA_DISTANCE]),
    direction: unturn([x / FOCAL_LENGTH / length, y / FOCAL_LENGTH / length, -1 / length]),
  };
}

/** Pushes dots away from the pointer and springs them back to their place. */
function createScatter() {
  const count = COUNT;
  const offsets = new Float32Array(count * 3);
  const speeds = new Float32Array(count * 3);
  // Every dot reacts a little differently, so the burst looks natural.
  const kicks = Float32Array.from({ length: count * 3 }, () => Math.random() * 2 - 1);
  let moving = false;

  const step = (
    seconds: number,
    ray: Ray | null,
    from: Float32Array,
    to: Float32Array,
    morph: number,
  ) => {
    if (!ray && !moving) return false;
    const drag = Math.exp(-DAMPING * seconds);
    let energy = 0;

    for (let i = 0; i < count; i++) {
      const at = i * 3;
      const home = i * FLOATS_PER_DOT;

      if (ray) {
        const homeAt = (axis: number) =>
          from[home + axis] + (to[home + axis] - from[home + axis]) * morph;
        const x = homeAt(0) + offsets[at] - ray.origin[0];
        const y = homeAt(1) + offsets[at + 1] - ray.origin[1];
        const z = homeAt(2) + offsets[at + 2] - ray.origin[2];
        const [dx, dy, dz] = ray.direction;
        const along = x * dx + y * dy + z * dz;
        const awayX = x - along * dx;
        const awayY = y - along * dy;
        const awayZ = z - along * dz;
        const distance = Math.sqrt(awayX * awayX + awayY * awayY + awayZ * awayZ);
        if (distance < REACH) {
          const force = (1 - distance / REACH) ** 2 * PUSH * seconds;
          const out = (force * (1 + 0.6 * kicks[at])) / (distance + 0.02);
          const towardsViewer = force * (0.5 + kicks[at + 2]) * 0.9;
          speeds[at] += awayX * out + kicks[at + 1] * force * 0.45 - dx * towardsViewer;
          speeds[at + 1] += awayY * out + kicks[at + 2] * force * 0.45 - dy * towardsViewer;
          speeds[at + 2] += awayZ * out + kicks[at] * force * 0.45 - dz * towardsViewer;
        }
      }

      const spring = SPRING * (1 + 0.5 * kicks[at + 1]) * seconds;
      for (let axis = at; axis < at + 3; axis++) {
        speeds[axis] = (speeds[axis] - offsets[axis] * spring) * drag;
        offsets[axis] += speeds[axis] * seconds;
        energy = Math.max(energy, Math.abs(offsets[axis]), Math.abs(speeds[axis]));
      }
    }

    moving = energy > 0.0005;
    if (!moving) offsets.fill(0);
    return true;
  };

  return { offsets, step };
}

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

const clamp = (value: number, low: number, high: number) => Math.min(Math.max(value, low), high);
const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount;
const smooth = (value: number) => {
  const x = clamp(value, 0, 1);
  return x * x * (3 - 2 * x);
};

/**
 * Finds where the shape belongs for the current scroll position.
 *
 * Each stop is an element with a data-shape, which the shape fills. Between two
 * stops, the shape stays on screen and turns into the next one.
 */
function locate(stops: HTMLElement[]) {
  const middle = innerHeight / 2 + 32;
  const spots = stops.map((stop) => {
    const box = stop.getBoundingClientRect();
    const size = Math.min(box.width, box.height, innerHeight - 140);
    // In a tall stop, the shape stays in the middle of the screen as the page moves.
    return {
      x: box.left + box.width / 2,
      size,
      first: box.top + size / 2,
      last: box.bottom - size / 2,
    };
  });

  const next = spots.findIndex((spot) => middle <= spot.last);
  const index = next < 0 ? spots.length - 1 : next;
  const spot = spots[index];
  if (index === 0 || next < 0 || middle >= spot.first) {
    return { spots, progress: index, y: clamp(middle, spot.first, spot.last) };
  }

  const before = spots[index - 1];
  const travelled = (middle - before.last) / (spot.first - before.last);
  const wide = innerWidth >= WIDE;
  const eased = wide ? smooth((travelled - 0.15) / 0.7) : smooth((travelled - 0.3) / 0.4);
  return {
    spots,
    progress: index - 1 + eased,
    y: wide ? middle : lerp(before.last, spot.first, eased),
  };
}

/** Draws one cloud of dots that moves from stop to stop, until the signal is aborted. */
export function showDots(canvas: HTMLCanvasElement, stops: HTMLElement[], signal: AbortSignal) {
  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl || !stops.length) return;

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scatter = createScatter();
  const ready = new Map<number, DotShape>();
  const shapeAt = (index: number) => {
    let shape = ready.get(index);
    if (!shape) {
      shape = shapes[stops[index].dataset.shape as ShapeName]();
      ready.set(index, shape);
    }
    return shape;
  };

  let program: WebGLProgram | null = null;
  let offsetBuffer: WebGLBuffer | null = null;
  const buffers = new Map<number, WebGLBuffer | null>();
  const uniforms: Record<string, WebGLUniformLocation | null> = {};

  let shown = locate(stops).progress;
  let yaw = 0;
  let pitch = 0;
  let targetYaw = 0;
  let targetPitch = 0;
  let drag: { x: number; yaw: number } | null = null;
  let pointer: { x: number; y: number } | null = null;
  let lastTime = 0;
  let frame = 0;

  const setUp = () => {
    buffers.clear();
    program = createProgram(gl);
    if (!program) return;
    gl.useProgram(program);
    for (const name of [
      ...["time", "pixelScale", "scan", "morph", "fade"],
      ...["turn", "centre", "extent"],
    ]) {
      uniforms[name] = gl.getUniformLocation(program, name);
    }
    offsetBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, offsetBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, scatter.offsets, gl.DYNAMIC_DRAW);
    const offsetAt = gl.getAttribLocation(program, "offset");
    gl.enableVertexAttribArray(offsetAt);
    gl.vertexAttribPointer(offsetAt, 3, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  };

  const connect = (role: "from" | "to", index: number) => {
    if (!buffers.has(index)) {
      buffers.set(index, gl.createBuffer());
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers.get(index)!);
      gl.bufferData(gl.ARRAY_BUFFER, shapeAt(index).dots, gl.STATIC_DRAW);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, buffers.get(index)!);
    let offset = 0;
    for (const [name, length] of attributes) {
      const location = gl.getAttribLocation(program!, role + name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, length, gl.FLOAT, false, FLOATS_PER_DOT * 4, offset * 4);
      offset += length;
    }
  };

  const draw = () => {
    if (!program || gl.isContextLost()) return;
    const time = still ? 0.4 : performance.now() / 1000;
    const seconds = clamp(time - lastTime, 0, 1 / 30);
    lastTime = time;
    const { spots, progress, y } = locate(stops);

    // Follow the scroll softly. With reduced motion, switch shapes without a flight.
    shown = still ? Math.round(progress) : lerp(shown, progress, 1 - Math.exp(-7 * seconds));
    if (Math.abs(shown - progress) < 0.0005) shown = progress;
    const fromIndex = Math.min(Math.floor(shown), stops.length - 1);
    const toIndex = Math.min(fromIndex + 1, stops.length - 1);
    const morph = shown - fromIndex;
    const between = (from: number, to: number) => lerp(from, to, morph);

    const x = between(spots[fromIndex].x, spots[toIndex].x);
    // The flying dots need some room around the shape.
    const half = between(spots[fromIndex].size, spots[toIndex].size) * 0.62;
    const [width, height] = [canvas.clientWidth, canvas.clientHeight];
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (y + half < 0 || y - half > height) return;

    const from = shapeAt(fromIndex);
    const to = morph > 0 ? shapeAt(toIndex) : from;
    const ease = still ? 1 : 0.07;
    yaw += (targetYaw - yaw) * ease;
    pitch += (targetPitch - pitch) * ease;
    const turnY = between(from.yaw, to.yaw) + yaw + Math.sin(time * 0.5) * 0.05;
    const turnX = between(from.pitch, to.pitch) + pitch + Math.sin(time * 0.7) * 0.03;

    connect("from", fromIndex);
    connect("to", morph > 0 ? toIndex : fromIndex);
    if (!still) {
      const near = pointer && [(pointer.x - x) / half, (y - pointer.y) / half];
      const over = near && Math.abs(near[0]) < 1 && Math.abs(near[1]) < 1;
      const lift = Math.sin(time * 0.9) * 0.03;
      const ray = over ? pointerRay(near[0], near[1], turnY, turnX, lift) : null;
      if (scatter.step(seconds, ray, from.dots, to.dots, morph)) {
        gl.bindBuffer(gl.ARRAY_BUFFER, offsetBuffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, scatter.offsets);
      }
    }

    // The dots can pass behind logos and text, so they fade on the way.
    const dim = innerWidth >= WIDE ? 0.5 : 0.8;
    gl.uniform1f(uniforms.time, time);
    gl.uniform1f(uniforms.morph, morph);
    gl.uniform1f(uniforms.fade, 1 - dim * Math.sin(morph * Math.PI));
    gl.uniform1f(uniforms.scan, between(from.scan, to.scan));
    gl.uniform1f(uniforms.pixelScale, ((half * 2) / 250) * (canvas.height / height));
    gl.uniform2f(uniforms.turn, turnY, turnX);
    gl.uniform2f(uniforms.centre, (x / width) * 2 - 1, 1 - (y / height) * 2);
    gl.uniform2f(uniforms.extent, (half * 2) / width, (half * 2) / height);
    gl.drawArrays(gl.POINTS, 0, COUNT);
  };

  const loop = () => {
    draw();
    frame = requestAnimationFrame(loop);
  };

  const resize = new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    draw();
  });

  const listen = { signal };
  canvas.addEventListener("webglcontextlost", (event) => event.preventDefault(), listen);
  canvas.addEventListener(
    "webglcontextrestored",
    () => {
      setUp();
      draw();
    },
    listen,
  );
  for (const stop of stops) {
    stop.addEventListener(
      "pointerdown",
      (event) => {
        drag = { x: event.clientX, yaw: targetYaw };
        pointer = { x: event.clientX, y: event.clientY };
        stop.setPointerCapture(event.pointerId);
      },
      listen,
    );
  }
  window.addEventListener(
    "pointermove",
    (event) => {
      if (drag || event.pointerType === "mouse") pointer = { x: event.clientX, y: event.clientY };
      if (drag) {
        targetYaw = drag.yaw + (event.clientX - drag.x) * 0.008;
        if (still) draw();
      } else if (event.pointerType === "mouse" && !still) {
        targetYaw = (event.clientX / innerWidth - 0.5) * 0.5;
        targetPitch = (event.clientY / innerHeight - 0.5) * 0.2;
      }
    },
    listen,
  );
  const release = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") pointer = null;
    if (!drag) return;
    drag = null;
    targetYaw = 0;
    if (still) draw();
  };
  window.addEventListener("pointerup", release, listen);
  window.addEventListener("pointercancel", release, listen);
  document.documentElement.addEventListener("pointerleave", () => (pointer = null), listen);

  setUp();
  resize.observe(canvas);
  if (still) window.addEventListener("scroll", draw, { signal, passive: true });
  else loop();

  // Build the other shapes one by one in quiet moments, so scrolling stays smooth.
  let upcoming = 0;
  const prepare = setInterval(() => {
    if (upcoming < stops.length) shapeAt(upcoming++);
    else clearInterval(prepare);
  }, 250);

  signal.addEventListener("abort", () => {
    clearInterval(prepare);
    resize.disconnect();
    cancelAnimationFrame(frame);
    buffers.forEach((buffer) => gl.deleteBuffer(buffer));
    gl.deleteBuffer(offsetBuffer);
    gl.deleteProgram(program);
  });
}
