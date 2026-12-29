const NAVY = [0.188, 0.196, 0.537];
const INK = [0.078, 0.082, 0.247];
const ORANGE = [0.992, 0.38, 0.004];

// The size of the print, in the same units as the camera distance below.
const WIDTH = 0.82;
const HEIGHT = 1.12;
const BASE_YAW = -0.45;
const BASE_PITCH = 0.08;
const CAMERA_DISTANCE = 5.9;
const FOCAL_LENGTH = 4.011;

// How the dots scatter around the pointer.
const REACH = 0.5;
const PUSH = 34;
const SPRING = 9;
const DAMPING = 3.4;

// Each dot: position (3), colour (3), drift (3), size (1), random offset (1).
const FLOATS_PER_DOT = 11;
const attributes = [
  ["position", 3],
  ["tint", 3],
  ["drift", 3],
  ["size", 1],
  ["seed", 1],
] as const;

const vertexShader = `
attribute vec3 position, tint, drift, offset;
attribute float size, seed;
uniform float time, pixelScale;
uniform vec2 turn;
varying vec3 colour;
varying float alpha;

void main() {
  vec3 p = position;
  alpha = 1.0;

  // Loose dots fly off the edge, fade out and start again.
  if (length(drift) > 0.0) {
    float k = fract(time * (0.05 + 0.07 * seed) + seed * 7.0);
    p += drift * k;
    p += vec3(sin(time + seed * 40.0), cos(time * 0.8 + seed * 30.0), sin(seed * 9.0 + time)) * 0.05 * k;
    alpha = smoothstep(0.0, 0.08, k) * (1.0 - k);
  }

  // The scan line lifts and colours the dots it passes.
  float distanceToScan = (position.y - sin(time * 0.9) * 1.15) * 7.0;
  float glow = exp(-distanceToScan * distanceToScan);
  float scattered = min(length(offset) * 2.2, 1.0);
  colour = mix(tint, vec3(${ORANGE.join(", ")}), max(glow, scattered * step(0.45, seed)));
  p.z += glow * 0.09;
  p += offset;

  vec2 c = cos(turn), s = sin(turn);
  p = vec3(c.x * p.x + s.x * p.z, p.y, c.x * p.z - s.x * p.x);
  p = vec3(p.x, c.y * p.y - s.y * p.z, s.y * p.y + c.y * p.z);
  p.y += sin(time * 0.9) * 0.03;

  float depth = ${CAMERA_DISTANCE.toFixed(1)} - p.z;
  gl_Position = vec4(p.xy * ${FOCAL_LENGTH}, 0.0, depth);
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

function createDots() {
  const dots: number[] = [];
  const add = (position: number[], tint: number[], size: number, drift = [0, 0, 0]) =>
    dots.push(...position, ...tint, ...drift, size, Math.random());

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

    const tint = NAVY.map((value, channel) => value + (INK[channel] - value) * edge);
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
  return new Float32Array(dots);
}

type Ray = { origin: number[]; direction: number[] };

/** Finds the line from the camera through the pointer, in the print's own space. */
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
function createScatter(dots: Float32Array) {
  const count = dots.length / FLOATS_PER_DOT;
  const offsets = new Float32Array(count * 3);
  const speeds = new Float32Array(count * 3);
  // Every dot reacts a little differently, so the burst looks natural.
  const kicks = Float32Array.from({ length: count * 3 }, () => Math.random() * 2 - 1);
  let moving = false;

  const step = (seconds: number, ray: Ray | null) => {
    if (!ray && !moving) return false;
    const drag = Math.exp(-DAMPING * seconds);
    let energy = 0;

    for (let i = 0; i < count; i++) {
      const at = i * 3;
      const home = i * FLOATS_PER_DOT;

      if (ray) {
        const x = dots[home] + offsets[at] - ray.origin[0];
        const y = dots[home + 1] + offsets[at + 1] - ray.origin[1];
        const z = dots[home + 2] + offsets[at + 2] - ray.origin[2];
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

/** Draws the fingerprint on the canvas until the signal is aborted. */
export function showFingerprint(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl) return;

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dots = createDots();
  const scatter = createScatter(dots);
  let program: WebGLProgram | null = null;
  let buffer: WebGLBuffer | null = null;
  let offsetBuffer: WebGLBuffer | null = null;
  let timeAt: WebGLUniformLocation | null = null;
  let turnAt: WebGLUniformLocation | null = null;
  let scaleAt: WebGLUniformLocation | null = null;

  let yaw = 0;
  let pitch = 0;
  let targetYaw = 0;
  let targetPitch = 0;
  let drag: { x: number; yaw: number } | null = null;
  let pointer: { x: number; y: number } | null = null;
  let lastTime = 0;
  let frame = 0;
  let onScreen = false;

  const setUp = () => {
    program = createProgram(gl);
    if (!program) return;
    gl.useProgram(program);
    timeAt = gl.getUniformLocation(program, "time");
    turnAt = gl.getUniformLocation(program, "turn");
    scaleAt = gl.getUniformLocation(program, "pixelScale");

    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, dots, gl.STATIC_DRAW);
    let offset = 0;
    for (const [name, length] of attributes) {
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, length, gl.FLOAT, false, FLOATS_PER_DOT * 4, offset * 4);
      offset += length;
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

  const draw = () => {
    if (!program || gl.isContextLost()) return;
    const time = still ? 0.4 : performance.now() / 1000;
    const ease = still ? 1 : 0.07;
    yaw += (targetYaw - yaw) * ease;
    pitch += (targetPitch - pitch) * ease;
    const turnY = BASE_YAW + yaw + Math.sin(time * 0.5) * 0.05;
    const turnX = BASE_PITCH + pitch + Math.sin(time * 0.7) * 0.03;

    if (!still) {
      const seconds = Math.min(time - lastTime, 1 / 30);
      lastTime = time;
      const lift = Math.sin(time * 0.9) * 0.03;
      const ray = pointer && pointerRay(pointer.x, pointer.y, turnY, turnX, lift);
      // The offset buffer stays bound after setUp, so it can be updated directly.
      if (scatter.step(seconds, ray)) {
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, scatter.offsets);
      }
    }

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(timeAt, time);
    gl.uniform1f(scaleAt, canvas.height / 250);
    gl.uniform2f(turnAt, turnY, turnX);
    gl.drawArrays(gl.POINTS, 0, dots.length / FLOATS_PER_DOT);
  };

  const loop = () => {
    draw();
    frame = onScreen && !still ? requestAnimationFrame(loop) : 0;
  };

  const resize = new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    draw();
  });
  // Only animate while the fingerprint is on screen.
  const visible = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen && !frame) loop();
  });

  const trackPointer = (event: PointerEvent) => {
    const area = canvas.getBoundingClientRect();
    const x = ((event.clientX - area.left) / area.width) * 2 - 1;
    const y = 1 - ((event.clientY - area.top) / area.height) * 2;
    pointer = Math.abs(x) < 1 && Math.abs(y) < 1 ? { x, y } : null;
  };
  const forgetPointer = () => {
    pointer = null;
  };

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
  canvas.addEventListener(
    "pointerdown",
    (event) => {
      drag = { x: event.clientX, yaw: targetYaw };
      trackPointer(event);
      canvas.setPointerCapture(event.pointerId);
    },
    listen,
  );
  window.addEventListener(
    "pointermove",
    (event) => {
      if (drag || event.pointerType === "mouse") trackPointer(event);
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
    if (event.pointerType !== "mouse") forgetPointer();
    if (!drag) return;
    drag = null;
    targetYaw = 0;
    if (still) draw();
  };
  window.addEventListener("pointerup", release, listen);
  window.addEventListener("pointercancel", release, listen);

  document.documentElement.addEventListener("pointerleave", forgetPointer, listen);

  setUp();
  resize.observe(canvas);
  visible.observe(canvas);

  signal.addEventListener("abort", () => {
    resize.disconnect();
    visible.disconnect();
    cancelAnimationFrame(frame);
    gl.deleteBuffer(buffer);
    gl.deleteBuffer(offsetBuffer);
    gl.deleteProgram(program);
  });
}
