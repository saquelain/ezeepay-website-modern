const NAVY = [0.188, 0.196, 0.537];
const INK = [0.078, 0.082, 0.247];
const ORANGE = [0.992, 0.38, 0.004];

// The size of the print, in the same units as the camera distance below.
const WIDTH = 0.82;
const HEIGHT = 1.12;
const BASE_YAW = -0.45;
const BASE_PITCH = 0.08;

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
attribute vec3 position, tint, drift;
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
  colour = mix(tint, vec3(${ORANGE.join(", ")}), glow);
  p.z += glow * 0.09;

  vec2 c = cos(turn), s = sin(turn);
  p = vec3(c.x * p.x + s.x * p.z, p.y, c.x * p.z - s.x * p.x);
  p = vec3(p.x, c.y * p.y - s.y * p.z, s.y * p.y + c.y * p.z);
  p.y += sin(time * 0.9) * 0.03;

  float depth = 5.9 - p.z;
  gl_Position = vec4(p.xy * 4.011, 0.0, depth);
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
  let program: WebGLProgram | null = null;
  let buffer: WebGLBuffer | null = null;
  let timeAt: WebGLUniformLocation | null = null;
  let turnAt: WebGLUniformLocation | null = null;
  let scaleAt: WebGLUniformLocation | null = null;

  let yaw = 0;
  let pitch = 0;
  let targetYaw = 0;
  let targetPitch = 0;
  let drag: { x: number; yaw: number } | null = null;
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
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  };

  const draw = () => {
    if (!program || gl.isContextLost()) return;
    const time = still ? 0.4 : performance.now() / 1000;
    const ease = still ? 1 : 0.07;
    yaw += (targetYaw - yaw) * ease;
    pitch += (targetPitch - pitch) * ease;

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(timeAt, time);
    gl.uniform1f(scaleAt, canvas.height / 250);
    gl.uniform2f(
      turnAt,
      BASE_YAW + yaw + Math.sin(time * 0.5) * 0.05,
      BASE_PITCH + pitch + Math.sin(time * 0.7) * 0.03,
    );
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
      canvas.setPointerCapture(event.pointerId);
    },
    listen,
  );
  window.addEventListener(
    "pointermove",
    (event) => {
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
  const release = () => {
    if (!drag) return;
    drag = null;
    targetYaw = 0;
    if (still) draw();
  };
  window.addEventListener("pointerup", release, listen);
  window.addEventListener("pointercancel", release, listen);

  setUp();
  resize.observe(canvas);
  visible.observe(canvas);

  signal.addEventListener("abort", () => {
    resize.disconnect();
    visible.disconnect();
    cancelAnimationFrame(frame);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  });
}
