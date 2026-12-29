import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export type ModelName = "kirana-shop" | "wallet" | "kite";

const views: Record<ModelName, { yaw: number; pitch: number; zoom: number }> = {
  "kirana-shop": { yaw: -0.5, pitch: 0.2, zoom: 1 },
  wallet: { yaw: -0.3, pitch: 0.1, zoom: 1 },
  kite: { yaw: -0.25, pitch: 0, zoom: 1.06 },
};

/** Re-parents a part under a group at its own centre, so it can spin in place. */
function pivotAtCentre(part: THREE.Object3D) {
  const parent = part.parent!;
  const pivot = new THREE.Group();
  pivot.position.copy(
    parent.worldToLocal(new THREE.Box3().setFromObject(part).getCenter(new THREE.Vector3())),
  );
  parent.add(pivot);
  pivot.updateWorldMatrix(true, false);
  pivot.attach(part);
  return pivot;
}

/** Shows a model on the canvas. Returns a function that stops and frees it. */
export async function showModel(
  canvas: HTMLCanvasElement,
  url: string,
  name: ModelName,
  signal: AbortSignal,
) {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const { scene: model } = await loader.loadAsync(url);
  if (signal.aborted) return;

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const view = views[name];
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
  pmrem.dispose();
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.75;

  const sun = new THREE.DirectionalLight("#fff4ea", 2.2);
  sun.position.set(-2.5, 4, 4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 4;
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -1.6, right: 1.6, top: 1.6, bottom: -1.6 });
  scene.add(sun);

  // Centre the model and fit it into a sphere of radius 1.
  const box = new THREE.Box3().setFromObject(model);
  const sphere = box.getBoundingSphere(new THREE.Sphere());
  model.position.sub(sphere.center);
  const turntable = new THREE.Group();
  turntable.add(model);
  turntable.scale.setScalar(view.zoom / sphere.radius);
  scene.add(turntable);
  scene.updateMatrixWorld(true);

  const coins: THREE.Group[] = [];
  model.traverse((part) => {
    if ((part as THREE.Mesh).isMesh) {
      const mesh = part as THREE.Mesh;
      const seeThrough = (mesh.material as THREE.Material).transparent;
      mesh.castShadow = !seeThrough;
      mesh.receiveShadow = !seeThrough;
    }
  });
  for (let i = 1; i <= 7; i++) {
    const coin = model.getObjectByName(`coin${i}`);
    if (coin) coins.push(pivotAtCentre(coin));
  }
  const coinHeights = coins.map((coin) => coin.position.y);
  const smallKites = ["smallKite1", "smallKite2"].flatMap((part) => {
    const kite = model.getObjectByName(part);
    return kite ? [pivotAtCentre(kite)] : [];
  });
  const kiteHeights = smallKites.map((kite) => kite.position.y);

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 20);
  camera.position.z = 4.25;

  let yaw = view.yaw;
  let pitch = view.pitch;
  let targetYaw = yaw;
  let targetPitch = pitch;
  let dragFrom: { x: number; yaw: number } | null = null;

  const draw = (time: number) => {
    const t = still ? 0 : time / 1000;
    yaw += (targetYaw - yaw) * (still ? 1 : 0.08);
    pitch += (targetPitch - pitch) * (still ? 1 : 0.08);
    turntable.rotation.set(pitch, yaw, 0);

    if (t) {
      turntable.position.y = Math.sin(t * 1.1) * 0.025;
      coins.forEach((coin, i) => {
        coin.position.y = coinHeights[i] + Math.sin(t * 1.4 + i * 1.3) * 0.035;
        coin.rotation.y = Math.sin(t * 0.8 + i) * 0.7;
      });
      smallKites.forEach((kite, i) => {
        kite.position.y = kiteHeights[i] + Math.sin(t * 1.2 + i * 2) * 0.05;
        kite.rotation.z = Math.sin(t * 0.9 + i * 2) * 0.12;
      });
      if (name === "kite") {
        turntable.rotation.z = Math.sin(t * 0.9) * 0.06;
        turntable.rotation.x += Math.sin(t * 0.7) * 0.08;
        turntable.position.y = Math.sin(t * 1.1) * 0.05;
      }
    }
    renderer.render(scene, camera);
  };
  const redraw = () => still && draw(0);

  const resize = new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    draw(performance.now());
  });
  resize.observe(canvas);

  // Only animate while the model is on screen.
  const visible = new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting && !still ? draw : null);
  });
  visible.observe(canvas);

  const onDown = (event: PointerEvent) => {
    dragFrom = { x: event.clientX, yaw: targetYaw };
    canvas.setPointerCapture(event.pointerId);
  };
  const onMove = (event: PointerEvent) => {
    if (dragFrom) {
      targetYaw = dragFrom.yaw + (event.clientX - dragFrom.x) * 0.008;
      redraw();
    } else if (event.pointerType === "mouse" && !still) {
      targetYaw = view.yaw + (event.clientX / innerWidth - 0.5) * 0.35;
      targetPitch = view.pitch + (event.clientY / innerHeight - 0.5) * 0.15;
    }
  };
  const onUp = () => {
    if (!dragFrom) return;
    dragFrom = null;
    targetYaw = view.yaw;
    redraw();
  };
  const events = { signal };
  canvas.addEventListener("pointerdown", onDown, events);
  window.addEventListener("pointermove", onMove, events);
  window.addEventListener("pointerup", onUp, events);
  window.addEventListener("pointercancel", onUp, events);

  signal.addEventListener("abort", () => {
    resize.disconnect();
    visible.disconnect();
    renderer.setAnimationLoop(null);
    model.traverse((part) => {
      const mesh = part as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
    });
    environment.dispose();
    renderer.dispose();
  });
}
