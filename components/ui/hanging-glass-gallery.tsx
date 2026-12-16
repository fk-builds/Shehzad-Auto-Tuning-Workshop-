"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type Pt = [number, number];
export type GlassImage = { src: string; alt?: string };
export type HangingGlassGalleryProps = {
  images?: GlassImage[];
  eyebrow?: string;
  title?: ReactNode;
  caption?: string;
  autoPlay?: boolean;
  height?: string;
  className?: string;
  style?: CSSProperties;
};

/** Deterministic pseudo-random numbers make the impact pattern reproducible. */
export function rng(seed: number) {
  let state = seed >>> 0 || 1;
  return () => {
    state ^= state << 13; state ^= state >>> 17; state ^= state << 5;
    return ((state >>> 0) % 100000) / 100000;
  };
}

/** Sutherland-Hodgman clipping against the image pane rectangle. */
export function clipRect(poly: Pt[], width: number, height: number) {
  const edges: [(p: Pt) => boolean, (a: Pt, b: Pt) => Pt][] = [
    [(p) => p[0] >= 0, (a, b) => { const t = (0 - a[0]) / (b[0] - a[0]); return [0, a[1] + t * (b[1] - a[1])]; }],
    [(p) => p[0] <= width, (a, b) => { const t = (width - a[0]) / (b[0] - a[0]); return [width, a[1] + t * (b[1] - a[1])]; }],
    [(p) => p[1] >= 0, (a, b) => { const t = (0 - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), 0]; }],
    [(p) => p[1] <= height, (a, b) => { const t = (height - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[1] - a[1]), height]; }],
  ];
  let out = poly;
  for (const [inside, intersect] of edges) {
    const input = out; out = [];
    for (let i = 0; i < input.length; i++) {
      const a = input[i], b = input[(i + 1) % input.length];
      const ia = inside(a), ib = inside(b);
      if (ia) out.push(a);
      if (ia !== ib) out.push(intersect(a, b));
    }
    if (!out.length) break;
  }
  return out;
}

export function area(poly: Pt[]) {
  let sum = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    sum += a[0] * b[1] - b[0] * a[1];
  }
  return Math.abs(sum) / 2;
}

/** Partition a pane into clipped, deterministic glass shards around an impact point. */
export function shatter(width: number, height: number, cx: number, cy: number, seed = 7) {
  const random = rng(seed), spokes = 14;
  const reach = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy)) * 1.05;
  const rings = [0, .045, .1, .17, .26, .37, .5, .67, 1].map((k) => k * reach);
  const base = random() * Math.PI * 2;
  const angles = rings.map(() => Array.from({ length: spokes }, (_, i) => base + ((i + .5 * (random() - .5)) / spokes) * Math.PI * 2));
  const points = rings.map((_, ri) => {
    const row = Array.from({ length: spokes }, (_, si): Pt => {
      const angle = angles[ri][si], last = ri === rings.length - 1;
      const radius = last ? rings[ri] / Math.cos(Math.PI / spokes) * 1.15 : rings[ri] * (ri === 0 ? 0 : .88 + random() * .24);
      return [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius];
    });
    row.push(row[0]); return row;
  });
  const shards: Pt[][] = [];
  for (let ri = 0; ri < rings.length - 1; ri++) for (let si = 0; si < spokes; si++) {
    const polygon = ri === 0
      ? [points[0][0], points[1][si], points[1][si + 1]]
      : [points[ri][si], points[ri + 1][si], points[ri + 1][si + 1], points[ri][si + 1]];
    const clipped = clipRect(polygon, width, height);
    if (clipped.length >= 3 && area(clipped) > 1e-5) shards.push(clipped);
  }
  return shards;
}

export function strike(seconds: number) {
  const crack = seconds < 0 ? 0 : Math.min(1, seconds / .32);
  const burst = seconds < .42 ? 0 : Math.min(1, (seconds - .42) / 1.8);
  const reform = seconds < 1.95 ? 0 : Math.min(1, (seconds - 1.95) / .55);
  return { crack, burst, reform, done: seconds >= 2.5 };
}

const PANE_W = 2.7, PANE_H = 3.5, PANE_D = .3, RIM = .2, ROUND = .16, SPAN = 18.4;
const FRAME_POS = [
  { x: 0, y: .1, z: 0, scale: 1 }, { x: 3.7, y: .9, z: -3.2, scale: .55 },
  { x: 6.4, y: -.2, z: -1.2, scale: .85 }, { x: 9.6, y: .7, z: -4.2, scale: .5 },
  { x: 12.2, y: 0, z: -.6, scale: .95 }, { x: 15.4, y: .8, z: -2.8, scale: .6 },
];

function roundedRect(width: number, height: number, radius: number, path: THREE.Shape | THREE.Path = new THREE.Shape()) {
  const x = -width / 2, y = -height / 2;
  path.moveTo(x + radius, y); path.lineTo(x + width - radius, y); path.quadraticCurveTo(x + width, y, x + width, y + radius);
  path.lineTo(x + width, y + height - radius); path.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  path.lineTo(x + radius, y + height); path.quadraticCurveTo(x, y + height, x, y + height - radius);
  path.lineTo(x, y + radius); path.quadraticCurveTo(x, y, x + radius, y); return path;
}
const reduceMotionQuery = "(prefers-reduced-motion: reduce)";

const css = `
.hgg-root{position:relative;isolation:isolate;display:grid;grid-template:1fr auto/1fr;width:100%;min-width:0;height:100vh;min-height:480px;overflow:hidden;background:radial-gradient(120% 90% at 50% 32%,#1d1a17 0%,#0d0c0b 58%,#070606 100%);color:#f2efe9;touch-action:pan-y}
.hgg-canvas{grid-area:1/1/3/2;width:100%;height:100%;min-height:0;display:block;cursor:grab;touch-action:pan-y}
.hgg-canvas:active{cursor:grabbing}.hgg-copy{grid-area:2/1/3/2;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;gap:24px;padding:clamp(20px,4vw,52px);padding-top:90px;pointer-events:none;background:linear-gradient(0deg,rgba(5,9,14,.96),rgba(5,9,14,.68) 52%,transparent)}
.hgg-text{display:grid;gap:10px;max-width:780px}.hgg-eyebrow{font:500 12px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:rgba(242,239,233,.6)}
.hgg-title{margin:0;font:italic 400 clamp(36px,5.6vw,84px)/.95 ui-serif,Georgia,'Times New Roman',serif;letter-spacing:-.02em;color:#f2efe9}.hgg-caption{margin:0;font:400 14px/1.45 ui-sans-serif,system-ui,sans-serif;color:rgba(242,239,233,.66);max-width:34ch}.hgg-count{font:500 12px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.14em;color:rgba(242,239,233,.6);white-space:nowrap;padding-bottom:4px}
.hgg-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap}.hgg-fallback{grid-area:1/1/3/2;z-index:2;display:flex;align-items:center;gap:12px;overflow:auto;padding:20px}.hgg-fallback img{height:min(48vh,320px);width:auto;max-width:78vw;object-fit:cover;border:1px solid #536171;border-radius:12px}
@media(max-width:640px){.hgg-copy{padding:24px 18px;padding-top:84px;align-items:flex-end}.hgg-count{display:none}.hgg-title{font-size:clamp(34px,10vw,52px)}.hgg-caption{font-size:12px}.hgg-fallback img{height:230px}}
@media(prefers-reduced-motion:reduce){.hgg-canvas{cursor:default}}
`;

type Shard = { mesh: THREE.Mesh<THREE.BufferGeometry, THREE.Material[]>; velocity: THREE.Vector3; spin: THREE.Vector3; home: THREE.Vector3 };
type Frame = { group: THREE.Group; photo: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>; photoFrame: number; hitAt: number | null; shards: Shard[]; crack?: THREE.LineSegments };

/** Interactive, illustrative glass gallery. Pass the workshop's own media via images. */
export default function HangingGlassGallery({
  images = [], eyebrow = "WORKSHOP MEDIA · OUR WORK", title = "Inside the workshop.",
  caption = "Drag to explore. Select a pane to reveal another workshop image.", autoPlay = true,
  height = "100svh", className = "", style,
}: HangingGlassGalleryProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const countRef = useRef<HTMLSpanElement | null>(null);
  const media = images.filter((image) => image?.src).slice(0, 24);

  useEffect(() => {
    const root = rootRef.current, canvas = canvasRef.current;
    if (!root || !canvas || !media.length) return;
    const reduced = window.matchMedia(reduceMotionQuery);
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      const fallback = document.createElement("div"); fallback.className = "hgg-fallback";
      media.forEach((item) => { const image = document.createElement("img"); image.src = item.src; image.alt = item.alt || "Workshop media"; image.loading = "lazy"; fallback.appendChild(image); });
      root.appendChild(fallback); return () => fallback.remove();
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0x0d0c0b, 8, 18);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), .04).texture; scene.environment = env;
    const camera = new THREE.PerspectiveCamera(42, 1, .1, 60); camera.position.set(0, .1, 6.1);
    scene.add(new THREE.AmbientLight(0xffffff, 1.4));
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-3, 5, 6); scene.add(key);
    const loader = new THREE.TextureLoader(); loader.setCrossOrigin("anonymous");
    const textures = media.map((item) => {
      const texture = loader.load(item.src, (loaded) => {
        const image = loaded.image as { width?: number; height?: number };
        if (!image.width || !image.height) return;
        const sourceAspect = image.width / image.height, paneAspect = PANE_W / PANE_H;
        if (sourceAspect > paneAspect) { loaded.repeat.x = paneAspect / sourceAspect; loaded.offset.x = (1 - loaded.repeat.x) / 2; }
        else { loaded.repeat.y = sourceAspect / paneAspect; loaded.offset.y = (1 - loaded.repeat.y) / 2; }
        loaded.needsUpdate = true;
      });
      texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
      texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy()); return texture;
    });
    const outerW = PANE_W + RIM * 2, outerH = PANE_H + RIM * 2;
    const ringShape = roundedRect(outerW, outerH, ROUND) as THREE.Shape;
    ringShape.holes.push(roundedRect(PANE_W, PANE_H, .02, new THREE.Path()) as THREE.Path);
    const bevel = { bevelEnabled: true, bevelSize: .035, bevelThickness: .035, bevelSegments: 3 };
    const ringGeo = new THREE.ExtrudeGeometry(ringShape, { depth: PANE_D, ...bevel, curveSegments: 6 }); ringGeo.translate(0, 0, -PANE_D / 2);
    const ringMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: .03, transparent: true, opacity: .16, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 3.2, depthWrite: false });
    const rimGeo = new THREE.EdgesGeometry(ringGeo, 28);
    const rimMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .5 });
    const sheetGeo = new THREE.ShapeGeometry(roundedRect(outerW, outerH, ROUND) as THREE.Shape, 6);
    const sheetMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: .02, transparent: true, opacity: .08, clearcoat: 1, envMapIntensity: 2.2, depthWrite: false });
    const photoGeo = new THREE.PlaneGeometry(PANE_W, PANE_H);
    const clampGeo = new THREE.BoxGeometry(.32, .42, PANE_D + .2);
    const clampMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .04, transparent: true, opacity: .28, clearcoat: 1, envMapIntensity: 3, depthWrite: false });
    const clampEdgeGeo = new THREE.EdgesGeometry(clampGeo);
    const capGeo = new THREE.CylinderGeometry(.05, .05, .14, 12);
    const capMat = new THREE.MeshStandardMaterial({ color: 0xd8dce3, metalness: .9, roughness: .25 });
    const wireMat = new THREE.LineBasicMaterial({ color: 0xb6b6b6, transparent: true, opacity: .32 });
    const sideMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, emissive: 0x2a3140, metalness: 0, roughness: .04, transparent: true, opacity: .78, clearcoat: 1, envMapIntensity: 2.4 });
    const hangerGeometries: THREE.BufferGeometry[] = [], photoMaterials: THREE.MeshBasicMaterial[] = [];
    const frames: Frame[] = FRAME_POS.map((position, index) => {
      const group = new THREE.Group(); group.position.set(position.x, position.y, position.z); group.scale.setScalar(position.scale);
      const imageIndex = index % textures.length;
      const photoMat = new THREE.MeshBasicMaterial({ map: textures[imageIndex] }); photoMaterials.push(photoMat);
      const photo = new THREE.Mesh(photoGeo, photoMat); photo.userData.index = index; group.add(photo);
      const glass = new THREE.Group();
      const ring = new THREE.Mesh(ringGeo, ringMat); ring.renderOrder = 2; glass.add(ring);
      glass.add(new THREE.LineSegments(rimGeo, rimMat));
      for (const z of [PANE_D / 2 + .036, -PANE_D / 2 - .036]) {
        const sheet = new THREE.Mesh(sheetGeo, sheetMat); sheet.position.z = z; sheet.renderOrder = 3; glass.add(sheet);
      }
      group.add(glass);
      const top = outerH / 2;
      for (const side of [-1, 1]) {
        const x = side * PANE_W * .34;
        const clamp = new THREE.Mesh(clampGeo, clampMat); clamp.position.set(x, top - .08, 0); clamp.renderOrder = 4; group.add(clamp);
        const edges = new THREE.LineSegments(clampEdgeGeo, rimMat); edges.position.copy(clamp.position); group.add(edges);
        const cap = new THREE.Mesh(capGeo, capMat); cap.position.set(x, top + .2, 0); group.add(cap);
        const wire = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, top + .27, 0), new THREE.Vector3(x * .55, 40, 0)]);
        hangerGeometries.push(wire); group.add(new THREE.Line(wire, wireMat));
      }
      scene.add(group);
      return { group, photo, photoFrame: imageIndex, hitAt: null, shards: [] };
    });
    const resize = () => {
      const rect = root.getBoundingClientRect(); const width = Math.max(1, rect.width), heightPx = Math.max(1, rect.height);
      renderer.setSize(width, heightPx, false); camera.aspect = width / heightPx;
      camera.fov = camera.aspect < .8 ? 58 : 42;
      camera.position.z = camera.aspect < .8 ? 8.4 : camera.aspect < 1.2 ? 7.4 : 6.1; camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize); observer.observe(root); resize();
    const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2();
    const state = { pan: 0, velocity: 0, dragging: false, moved: 0, lastX: 0, touched: false, hover: -1, nextAuto: 4.4, clock: 0 };
    const point = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect(); pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, -((event.clientY - rect.top) / rect.height * 2 - 1));
      raycaster.setFromCamera(pointer, camera); const hits = raycaster.intersectObjects(frames.map((frame) => frame.photo), false);
      return hits.length && hits[0].uv ? { frame: frames[hits[0].object.userData.index as number], uv: hits[0].uv, index: hits[0].object.userData.index as number } : null;
    };
    const breakPane = (frame: Frame, u: number, v: number) => {
      if (frame.hitAt !== null) return;
      const cx = u * PANE_W, cy = v * PANE_H;
      const polygons = shatter(PANE_W, PANE_H, cx, cy, Math.floor(state.clock * 10000) + frame.photoFrame + 1);
      const crackPoints: THREE.Vector3[] = [];
      const random = rng(Math.floor(state.clock * 1000) + 11);
      frame.shards = polygons.map((polygon) => {
        const shape = new THREE.Shape(polygon.map(([x, y]) => new THREE.Vector2(x, y)));
        const geometry = new THREE.ExtrudeGeometry(shape, { depth: PANE_D * .85, bevelEnabled: false });
        const uv = geometry.getAttribute("uv") as THREE.BufferAttribute, vertex = geometry.getAttribute("position") as THREE.BufferAttribute;
        for (let k = 0; k < uv.count; k++) uv.setXY(k, vertex.getX(k) / PANE_W, vertex.getY(k) / PANE_H);
        uv.needsUpdate = true;
        const centerX = polygon.reduce((sum, p) => sum + p[0], 0) / polygon.length;
        const centerY = polygon.reduce((sum, p) => sum + p[1], 0) / polygon.length;
        geometry.translate(-centerX, -centerY, -PANE_D * .4);
        const faceMat = new THREE.MeshBasicMaterial({ map: textures[frame.photoFrame], transparent: true });
        const mesh = new THREE.Mesh(geometry, [faceMat, sideMat]);
        mesh.position.set(centerX - PANE_W / 2, centerY - PANE_H / 2, .02); mesh.userData.startedAt = state.clock; frame.group.add(mesh);
        const dx = mesh.position.x - (cx - PANE_W / 2), dy = mesh.position.y - (cy - PANE_H / 2), distance = Math.hypot(dx, dy) + .15, push = 1.5 / (.45 + distance);
        polygon.forEach((a, i) => { const b = polygon[(i + 1) % polygon.length]; crackPoints.push(new THREE.Vector3(a[0] - PANE_W / 2, a[1] - PANE_H / 2, .11), new THREE.Vector3(b[0] - PANE_W / 2, b[1] - PANE_H / 2, .11)); });
        return { mesh, home: mesh.position.clone(), velocity: new THREE.Vector3(dx / distance * push * (.6 + random() * .7), dy / distance * push * (.5 + random() * .7) + .35, (.5 + random() * 1.4) * (1.6 / (.6 + distance))), spin: new THREE.Vector3((random() - .5) * 5, (random() - .5) * 5, (random() - .5) * 3.5) };
      });
      const geometry = new THREE.BufferGeometry().setFromPoints(crackPoints); const material = new THREE.LineBasicMaterial({ color: 0xe5f5ff, transparent: true, opacity: .8 }); frame.crack = new THREE.LineSegments(geometry, material); frame.group.add(frame.crack);
      frame.hitAt = state.clock; frame.photo.visible = false;
    };
    let pointerId: number | null = null;
    const down = (event: PointerEvent) => { state.dragging = true; state.touched = true; state.lastX = event.clientX; state.moved = 0; pointerId = event.pointerId; canvas.setPointerCapture(event.pointerId); };
    const move = (event: PointerEvent) => {
      const hit = point(event); state.hover = hit?.index ?? -1; canvas.style.cursor = hit && !state.dragging ? "pointer" : "grab";
      if (!state.dragging) return;
      const delta = event.clientX - state.lastX; state.lastX = event.clientX; state.moved += Math.abs(delta); state.pan -= delta * .012; state.velocity = -delta * .45;
    };
    const up = (event: PointerEvent) => {
      if (!state.dragging) return;
      state.dragging = false;
      if (pointerId !== null && canvas.hasPointerCapture(pointerId)) canvas.releasePointerCapture(pointerId);
      pointerId = null;
      if (state.moved < 7) { const hit = point(event); if (hit) breakPane(hit.frame, hit.uv.x, hit.uv.y); }
    };
    canvas.addEventListener("pointerdown", down); canvas.addEventListener("pointermove", move); canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
    let raf = 0, previous = performance.now(), visible = true;
    const animate = (now: number) => {
      const dt = Math.min(.05, (now - previous) / 1000); previous = now; state.clock += dt;
      if (!state.dragging) { state.velocity *= Math.exp(-dt * 3); state.pan += (reduced.matches || state.touched ? 0 : .11 * dt) + state.velocity * dt * .02; }
      let front = 0, closest = Infinity;
      frames.forEach((frame, index) => {
        const spec = FRAME_POS[index], x = ((((spec.x - state.pan * 3) % SPAN) + SPAN * 1.5) % SPAN) - SPAN / 2;
        const sway = reduced.matches ? 0 : Math.sin(state.clock * .65 + index * 1.4) * .035;
        const focus = frame.hitAt === null && state.hover === index ? 1 : 0;
        frame.group.position.set(x, spec.y + sway, spec.z + focus * .25); frame.group.rotation.set(sway, (-.45 - x * .04) * (1 - focus * .7), sway * .4); frame.group.scale.setScalar(spec.scale * (1 + focus * .05));
        const distance = Math.abs(x) + Math.abs(spec.z) * .6; if (distance < closest) { closest = distance; front = index; }
        if (frame.hitAt !== null) {
          const progress = strike(state.clock - frame.hitAt);
          frame.shards.forEach((shard) => {
            const t = progress.burst, travel = (1 - Math.exp(-2.6 * t * 1.8)) / 2.6;
            shard.mesh.position.set(shard.home.x + shard.velocity.x * travel * 2.2, shard.home.y + shard.velocity.y * travel * 2.2 - .75 * (t * 1.8) ** 2, shard.home.z + shard.velocity.z * travel * 2.4);
            shard.mesh.rotation.set(shard.spin.x * travel * 2, shard.spin.y * travel * 2, shard.spin.z * travel * 2);
            ((shard.mesh.material as THREE.Material[])[0] as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - Math.max(0, (t - .62) / .38));
          });
          if (frame.crack) { (frame.crack.material as THREE.LineBasicMaterial).opacity = progress.burst > .25 ? 0 : progress.crack * .8; }
          if (progress.done) {
            frame.shards.forEach((shard) => { frame.group.remove(shard.mesh); shard.mesh.geometry.dispose(); (shard.mesh.material as THREE.Material[])[0].dispose(); });
            frame.shards = []; if (frame.crack) { frame.group.remove(frame.crack); frame.crack.geometry.dispose(); (frame.crack.material as THREE.Material).dispose(); frame.crack = undefined; }
            frame.photoFrame = (frame.photoFrame + 1) % textures.length; frame.photo.material.map = textures[frame.photoFrame]; frame.photo.material.needsUpdate = true; frame.photo.visible = true; frame.hitAt = null;
          }
        }
      });
      if (autoPlay && !state.touched && !reduced.matches && state.clock > state.nextAuto) { const frame = frames[(front + 1) % frames.length]; breakPane(frame, .47, .57); state.nextAuto = state.clock + 7.2; }
      if (countRef.current) countRef.current.textContent = `${String(front + 1).padStart(2, "0")} / ${String(frames.length).padStart(2, "0")}`;
      renderer.render(scene, camera); raf = visible ? requestAnimationFrame(animate) : 0;
    };
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible && !raf) { previous = performance.now(); raf = requestAnimationFrame(animate); } });
    visibility.observe(root); raf = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(raf); visibility.disconnect(); observer.disconnect();
      canvas.removeEventListener("pointerdown", down); canvas.removeEventListener("pointermove", move); canvas.removeEventListener("pointerup", up); canvas.removeEventListener("pointercancel", up);
      frames.forEach((frame) => { frame.photo.material.dispose(); frame.shards.forEach((shard) => { shard.mesh.geometry.dispose(); (shard.mesh.material as THREE.Material[])[0].dispose(); }); if (frame.crack) { frame.group.remove(frame.crack); frame.crack.geometry.dispose(); (frame.crack.material as THREE.Material).dispose(); } });
      textures.forEach((texture) => texture.dispose()); hangerGeometries.forEach((geometry) => geometry.dispose()); photoGeo.dispose(); ringGeo.dispose(); rimGeo.dispose(); sheetGeo.dispose(); clampGeo.dispose(); clampEdgeGeo.dispose(); capGeo.dispose(); ringMat.dispose(); rimMat.dispose(); sheetMat.dispose(); clampMat.dispose(); capMat.dispose(); wireMat.dispose(); sideMat.dispose(); renderer.dispose(); env.dispose(); pmrem.dispose();
    };
  }, [media, autoPlay]);

  if (!media.length) return <section className={`hgg-root ${className}`} style={{ minHeight: height, height, ...style }}><p className="hgg-caption">Workshop photos will appear here when the media library is configured.</p></section>;
  return <section ref={rootRef} className={`hgg-root ${className}`} style={{ minHeight: height, height, ...style }} aria-label="Interactive workshop image gallery">
    <style>{css}</style>
    <canvas ref={canvasRef} className="hgg-canvas" aria-hidden="true" />
    <div className="hgg-copy"><div className="hgg-text">{eyebrow && <span className="hgg-eyebrow">{eyebrow}</span>}<h2 className="hgg-title">{title}</h2>{caption && <p className="hgg-caption">{caption}</p>}</div><span className="hgg-count" ref={countRef}>01 / 06</span></div>
    <ul className="hgg-sr" aria-label="Workshop gallery image descriptions">{media.map((image, index) => <li key={`${image.src}-${index}`}><a href={image.src} target="_blank" rel="noreferrer">{image.alt || `Workshop image ${index + 1}`}</a></li>)}</ul>
  </section>;
}
