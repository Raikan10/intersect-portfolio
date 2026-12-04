// The AI-native ladder in 3D: five rising blocks, each wired along the floor
// into an Intersect hub tile. Loaded lazily by AiLadder.astro once the section
// is near the viewport, so three.js never touches first paint.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { Line2 } from "three/examples/jsm/lines/Line2.js";
import { LineGeometry } from "three/examples/jsm/lines/LineGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import logoSvg from "../../public/Logo.svg?raw";

type Level = { name: string };

const COLORS = ["#dfe3ec", "#c9d1ff", "#8e9fff", "#2347ff", "#050a1f"];
const INK = ["#0b0f19", "#0b0f19", "#0b0f19", "#ffffff", "#ffffff"];
const COBALT = new THREE.Color("#2347ff");
const W = 1.7, D = 1.5, GAP = 0.34;
const HEIGHTS = [1.25, 2.0, 2.75, 3.5, 4.25];
const HUB = { z: 5.2, size: 2.2, h: 0.32 };

const ease = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);

function labelTexture(num: string, name: string, ink: string) {
  const c = document.createElement("canvas");
  c.width = 640; c.height = 400;
  const g = c.getContext("2d")!;
  g.fillStyle = ink;
  g.globalAlpha = 0.7;
  g.font = '500 64px "Geist Mono", ui-monospace, monospace';
  g.fillText(num, 50, 100);
  g.globalAlpha = 1;
  let size = 104;
  g.font = `300 ${size}px "Inter Tight", sans-serif`;
  while (g.measureText(name).width > 560 && size > 60) { size -= 4; g.font = `300 ${size}px "Inter Tight", sans-serif`; }
  g.fillText(name, 44, 100 + size + 16);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function hubMark() {
  const data = new SVGLoader().parse(logoSvg);
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: COBALT, roughness: 0.35, metalness: 0.15 });
  for (const p of data.paths) {
    for (const shape of SVGLoader.createShapes(p)) {
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 90, bevelEnabled: false, curveSegments: 6 });
      group.add(new THREE.Mesh(geo, mat));
    }
  }
  const box = new THREE.Box3().setFromObject(group);
  const size = box.getSize(new THREE.Vector3());
  const s = 1.45 / Math.max(size.x, size.y);
  const centre = box.getCenter(new THREE.Vector3());
  group.children.forEach((m) => (m as THREE.Mesh).geometry.translate(-centre.x, -centre.y, 0));
  // SVG y points down; flip it, then lay the mark flat on the tile.
  group.scale.set(s, -s, s);
  const holder = new THREE.Group();
  holder.add(group);
  holder.rotation.x = -Math.PI / 2;
  holder.position.set(0, HUB.h + 0.001, HUB.z);
  holder.traverse((o) => { o.castShadow = true; });
  return holder;
}

export async function mountLadder(figure: HTMLElement, levels: Level[]) {
  const stage = figure.querySelector<HTMLElement>(".ladder__stage")!;
  const items = [...figure.querySelectorAll<HTMLElement>(".ladder__col")];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  await Promise.all([
    document.fonts.load('300 104px "Inter Tight"'),
    document.fonts.load('500 44px "Geist Mono"'),
  ]).catch(() => {});

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  stage.appendChild(renderer.domElement);
  figure.classList.add("is-3d");

  const scene = new THREE.Scene();
  const world = new THREE.Group();
  scene.add(world);

  scene.add(new THREE.HemisphereLight("#ffffff", "#c8cfe0", 2.1));
  const sun = new THREE.DirectionalLight("#ffffff", 2.2);
  sun.position.set(-1.5, 14, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 6;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 30 });
  scene.add(sun);
  const rim = new THREE.DirectionalLight("#c9d1ff", 0.7);
  rim.position.set(8, 4, -6);
  scene.add(rim);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.07 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  world.add(floor);

  // Blocks
  const total = 5 * W + 4 * GAP;
  const xs = HEIGHTS.map((_, i) => -total / 2 + W / 2 + i * (W + GAP));
  const bars = HEIGHTS.map((h, i) => {
    const g = new THREE.Group();
    g.position.x = xs[i];
    const mat = new THREE.MeshStandardMaterial({ color: COLORS[i], roughness: 0.62, metalness: 0.02, emissive: COBALT, emissiveIntensity: 0 });
    const body = new THREE.Mesh(new RoundedBoxGeometry(W, 1, D, 5, 0.09), mat);
    body.castShadow = body.receiveShadow = true;
    body.userData.index = i;
    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(W - 0.12, (W - 0.12) * 0.625),
      new THREE.MeshBasicMaterial({ map: labelTexture(`0${i + 1}`, levels[i].name, INK[i]), transparent: true, depthWrite: false }),
    );
    g.add(body, label);
    world.add(g);
    return { g, body, label, mat, h, lift: 0 };
  });

  // Hub tile with the mark on top
  const tile = new THREE.Mesh(
    new RoundedBoxGeometry(HUB.size, HUB.h, HUB.size, 6, 0.14),
    new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.5 }),
  );
  tile.position.set(0, HUB.h / 2, HUB.z);
  tile.castShadow = tile.receiveShadow = true;
  world.add(tile, hubMark());

  // Wires: out of each block's front, along the floor, into the back of the hub.
  const y = 0.012;
  const back = HUB.z - HUB.size / 2;
  const turns = [3.25, 2.35, 0, 2.35, 3.25];
  const entries = [-0.72, -0.36, 0, 0.36, 0.72];
  const nodeGeo = new THREE.SphereGeometry(0.1, 28, 20);
  const ringGeo = new THREE.RingGeometry(0.13, 0.155, 48);
  const dotMat = new THREE.MeshStandardMaterial({ color: COBALT, roughness: 0.3, emissive: COBALT, emissiveIntensity: 0.35 });
  const wires = xs.map((x, i) => {
    const z0 = D / 2 + 0.22;
    const pts = i === 2
      ? [x, y, z0, 0, y, back]
      : [x, y, z0, x, y, turns[i], entries[i], y, turns[i], entries[i], y, back];
    const geo = new LineGeometry();
    geo.setPositions(pts);
    const mat = new LineMaterial({ color: COBALT, linewidth: 1.7, dashed: true, dashSize: 0.13, gapSize: 0.1, transparent: true, opacity: 0 });
    const line = new Line2(geo, mat);
    line.computeLineDistances();
    world.add(line);
    const path = new THREE.CurvePath<THREE.Vector3>();
    for (let k = 0; k + 5 < pts.length; k += 3) {
      path.add(new THREE.LineCurve3(new THREE.Vector3(pts[k], y, pts[k + 2]), new THREE.Vector3(pts[k + 3], y, pts[k + 5])));
    }
    for (const [px, pz] of [[pts[0], pts[2]], [pts[pts.length - 3], pts[pts.length - 1]]]) {
      const n = new THREE.Mesh(nodeGeo, dotMat);
      n.position.set(px, 0.1, pz);
      n.castShadow = true;
      world.add(n);
    }
    const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: COBALT, transparent: true, opacity: 0 }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(pts[0], y + 0.002, pts[2]);
    world.add(ring);
    const packet = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 14), new THREE.MeshBasicMaterial({ color: COBALT, transparent: true, opacity: 0 }));
    world.add(packet);
    return { mat, path, ring, packet, phase: i * 0.37 };
  });

  // Camera: a fixed three-quarter view, framed to whatever box the stage gives us.
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  const target = new THREE.Vector3(0, 1.4, 2.2);
  camera.position.copy(target).add(new THREE.Vector3(2.2, 9.4, 13.8));
  camera.lookAt(target);
  camera.updateMatrixWorld();
  const bounds = new THREE.Box3(new THREE.Vector3(-total / 2 - 0.1, 0, -D / 2), new THREE.Vector3(total / 2 + 0.1, HEIGHTS[4] + 0.1, HUB.z + HUB.size / 2));

  function fit() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const inv = camera.matrixWorldInverse;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (let k = 0; k < 8; k++) {
      const p = new THREE.Vector3(k & 1 ? bounds.max.x : bounds.min.x, k & 2 ? bounds.max.y : bounds.min.y, k & 4 ? bounds.max.z : bounds.min.z).applyMatrix4(inv);
      minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
    }
    const pad = 1.03;
    let bw = (maxX - minX) * pad, bh = (maxY - minY) * pad;
    if (bw / bh > w / h) bh = bw * (h / w); else bw = bh * (w / h);
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    Object.assign(camera, { left: cx - bw / 2, right: cx + bw / 2, top: cy + bh / 2, bottom: cy - bh / 2 });
    camera.updateProjectionMatrix();
    wires.forEach((wv) => wv.mat.resolution.set(w, h));
  }

  // Interaction: hover a block or its description to pick it out.
  let active = -1;
  const setActive = (i: number) => {
    active = i;
    items.forEach((el, k) => el.classList.toggle("is-active", k === i));
    stage.style.cursor = i >= 0 ? "pointer" : "";
    wake();
  };
  items.forEach((el, i) => {
    el.addEventListener("pointerenter", () => setActive(i));
    el.addEventListener("pointerleave", () => setActive(-1));
    el.addEventListener("focusin", () => setActive(i));
    el.addEventListener("focusout", () => setActive(-1));
  });
  const ray = new THREE.Raycaster();
  const ptr = new THREE.Vector2();
  let tilt = 0, tiltTo = 0;
  stage.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    tiltTo = still ? 0 : ptr.x * 0.07;
    ray.setFromCamera(ptr, camera);
    const hit = ray.intersectObjects(bars.map((b) => b.body))[0];
    const i = hit ? (hit.object.userData.index as number) : -1;
    if (i !== active) setActive(i);
  });
  stage.addEventListener("pointerleave", () => { tiltTo = 0; setActive(-1); });

  // Timeline: blocks rise in order, then the wires and packets come on.
  let start = -1;
  let visible = false;
  let raf = 0;
  const clock = new THREE.Clock();

  function frame() {
    raf = 0;
    const now = clock.getElapsedTime();
    const t = start < 0 ? 0 : still ? 99 : now - start;
    tilt += (tiltTo - tilt) * 0.08;
    world.rotation.y = tilt;
    let busy = Math.abs(tiltTo - tilt) > 0.0005;

    bars.forEach((b, i) => {
      const grow = Math.max(ease((t - i * 0.12) / 1.1), 0.02);
      const liftTo = active === i ? 0.18 : 0;
      b.lift += (liftTo - b.lift) * 0.15;
      if (Math.abs(liftTo - b.lift) > 0.001) busy = true;
      const h = b.h * grow;
      b.body.scale.y = h;
      b.body.position.y = h / 2 + b.lift;
      b.label.position.set(0, h + b.lift - 0.5 * (W - 0.12) * 0.625 - 0.07, D / 2 + 0.004);
      b.label.visible = h > 1;
      (b.label.material as THREE.MeshBasicMaterial).opacity = ease((t - i * 0.12 - 0.7) / 0.5);
      b.mat.emissiveIntensity += ((active === i && i < 3 ? 0.12 : 0) - b.mat.emissiveIntensity) * 0.15;
    });

    const wireOn = ease((t - 1.3) / 0.8);
    wires.forEach((wv, i) => {
      const lit = active < 0 || active === i;
      wv.mat.opacity = wireOn * (lit ? 0.9 : 0.25);
      wv.mat.linewidth = active === i ? 2.6 : 1.7;
      if (!still) wv.mat.dashOffset -= 0.006;
      const u = ((now * 0.22 + wv.phase) % 1);
      wv.packet.position.copy(wv.path.getPointAt(still ? 1 : u));
      wv.packet.position.y = 0.075;
      (wv.packet.material as THREE.MeshBasicMaterial).opacity = still ? 0 : wireOn * (lit ? 1 : 0.3) * Math.min(u * 8, (1 - u) * 8, 1);
      const pulse = (now * 0.6 + wv.phase) % 1;
      wv.ring.scale.setScalar(1 + pulse * 1.6);
      (wv.ring.material as THREE.MeshBasicMaterial).opacity = still ? 0 : wireOn * (1 - pulse) * 0.55;
    });

    renderer.render(scene, camera);
    const settling = start >= 0 && t < 3;
    if (visible && (!still || settling || busy)) raf = requestAnimationFrame(frame);
  }
  function wake() { if (!raf) raf = requestAnimationFrame(frame); }

  new ResizeObserver(() => { fit(); wake(); }).observe(stage);
  new IntersectionObserver((entries) => {
    visible = entries.some((e) => e.isIntersecting);
    if (visible && start < 0) start = clock.getElapsedTime();
    if (visible) wake();
  }, { threshold: 0.2 }).observe(stage);
  fit();
  wake();
}
