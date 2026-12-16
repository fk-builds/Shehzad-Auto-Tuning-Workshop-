let THREE = null;

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.38, metalness: 0.48, ...extra });

function box(parent, name, size, pos, mat, part) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), mat);
  mesh.name = name; mesh.position.set(...pos); mesh.castShadow = true; mesh.receiveShadow = true;
  if (part) mesh.userData.part = part;
  parent.add(mesh); return mesh;
}
function cylinder(parent, name, radiusTop, radiusBottom, height, pos, rotation, mat, part, radial = 24) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radiusTop, radiusBottom, height, radial), mat);
  mesh.name = name; mesh.position.set(...pos); mesh.rotation.set(...rotation); mesh.castShadow = true;
  if (part) mesh.userData.part = part;
  parent.add(mesh); return mesh;
}
function addFloor(scene) {
  const floor = new THREE.Mesh(new THREE.CircleGeometry(5.2, 72), material('#10151c', { roughness: 0.78, metalness: 0.12 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.025; floor.receiveShadow = true; scene.add(floor);
  const grid = new THREE.GridHelper(12, 30, '#168bff', '#252b34'); grid.position.y = -0.012;
  grid.material.transparent = true; grid.material.opacity = 0.23; scene.add(grid);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.009, 6, 120), new THREE.MeshBasicMaterial({ color: '#168bff', transparent: true, opacity: 0.46 }));
  ring.rotation.x = Math.PI / 2; ring.position.y = 0.01; scene.add(ring);
}
function lightScene(scene) {
  scene.add(new THREE.HemisphereLight('#d9e7ff', '#11151d', 2.05));
  const key = new THREE.DirectionalLight('#f4f7ff', 3.2); key.position.set(4, 7, 5); scene.add(key);
  const blue = new THREE.PointLight('#168bff', 26, 11, 2); blue.position.set(-3, 2.1, -2); scene.add(blue);
  const rim = new THREE.PointLight('#b7d7ff', 18, 10, 2); rim.position.set(1, 2.3, 3); scene.add(rim);
}
function buildCar() {
  const root = new THREE.Group(); root.name = 'original-procedural-car-visualization';
  const bodyMat = material('#17283c', { metalness: 0.82, roughness: 0.23, clearcoat: 0.75 });
  const glassMat = material('#07121f', { metalness: 0.66, roughness: 0.14, transparent: true, opacity: 0.94 });
  const tireMat = material('#090b0f', { metalness: 0.05, roughness: 0.84 });
  const rimMat = material('#9da9b7', { metalness: 0.92, roughness: 0.24 });
  const glowMat = new THREE.MeshStandardMaterial({ color: '#a9deff', emissive: '#168bff', emissiveIntensity: 2.8, metalness: 0.35, roughness: 0.2 });
  const profile = new THREE.Shape();
  profile.moveTo(-2.08, 0.18); profile.lineTo(-2.02, 0.48); profile.quadraticCurveTo(-1.83, 0.68, -1.47, 0.73);
  profile.lineTo(-0.96, 1.14); profile.quadraticCurveTo(-0.75, 1.31, -0.48, 1.31);
  profile.lineTo(0.58, 1.31); profile.quadraticCurveTo(0.87, 1.27, 1.02, 0.98);
  profile.lineTo(1.67, 0.76); profile.quadraticCurveTo(1.98, 0.66, 2.05, 0.4); profile.lineTo(2.02, 0.18); profile.closePath();
  const shell = new THREE.Mesh(new THREE.ExtrudeGeometry(profile, { depth: 1.58, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.08, bevelThickness: 0.07 }), bodyMat);
  shell.position.z = -0.79; shell.castShadow = true; shell.receiveShadow = true; root.add(shell);
  const windowShape = new THREE.Shape(); windowShape.moveTo(-0.9, 0.77); windowShape.lineTo(-0.42, 1.2); windowShape.lineTo(0.48, 1.2); windowShape.lineTo(0.78, 0.84); windowShape.closePath();
  [-0.806, 0.806].forEach(z => {
    const pane = new THREE.Mesh(new THREE.ShapeGeometry(windowShape), glassMat); pane.position.z = z; pane.userData.part = 'body'; root.add(pane);
    const trim = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(windowShape.getPoints(32).map(p => new THREE.Vector3(p.x, p.y, z * 1.001))), new THREE.LineBasicMaterial({ color: '#6e8ba5', transparent: true, opacity: 0.52 })); root.add(trim);
  });
  // Dark roof, rocker, front/rear light bars and compact aero details.
  box(root, 'roof-glass', [0.82, 0.055, 1.34], [0.05, 1.27, 0], glassMat, 'body');
  box(root, 'front-splitter', [0.15, 0.07, 1.72], [2.03, 0.22, 0], material('#080d14', { metalness: 0.75 }), 'body');
  box(root, 'rear-diffuser', [0.16, 0.09, 1.64], [-2.01, 0.2, 0], material('#070b10', { metalness: 0.78 }), 'body');
  [-0.49, 0.49].forEach(z => {
    box(root, 'headlamp', [0.12, 0.1, 0.25], [1.82, 0.59, z], glowMat, 'body');
    box(root, 'tail-lamp', [0.08, 0.09, 0.31], [-1.87, 0.55, z], new THREE.MeshStandardMaterial({ color: '#ff364d', emissive: '#ff182a', emissiveIntensity: 1.8 }), 'body');
  });
  [-1.35, 1.3].forEach(x => [-1, 1].forEach(side => {
    const z = side * 0.84;
    cylinder(root, 'performance-tire', 0.38, 0.38, 0.22, [x, 0.36, z], [Math.PI / 2, 0, 0], tireMat, 'wheels', 32);
    cylinder(root, 'machined-wheel', 0.23, 0.23, 0.235, [x, 0.36, z + side * 0.012], [Math.PI / 2, 0, 0], rimMat, 'wheels', 12);
    cylinder(root, 'wheel-hub', 0.075, 0.075, 0.24, [x, 0.36, z + side * 0.02], [Math.PI / 2, 0, 0], material('#168bff', { emissive: '#0873db', emissiveIntensity: 0.4 }), 'wheels', 16);
  }));
  return root;
}
function buildEngine() {
  const root = new THREE.Group(); root.name = 'original-simplified-engine-visualization';
  const blockMat = material('#465363', { metalness: 0.78, roughness: 0.34 });
  const steel = material('#c3ccd5', { metalness: 0.95, roughness: 0.22 });
  const blue = material('#147ed0', { metalness: 0.64, roughness: 0.26, emissive: '#063d70', emissiveIntensity: 0.32 });
  const copper = material('#c8793b', { metalness: 0.82, roughness: 0.27 });
  box(root, 'engine-block', [1.6, 0.92, 1.12], [0, 0.12, 0], blockMat, 'block');
  box(root, 'cylinder-head', [1.48, 0.28, 1.04], [0, 0.72, 0], steel, 'block');
  for (let i = 0; i < 4; i++) {
    const x = -0.53 + i * 0.35;
    cylinder(root, 'cylinder-liner', 0.115, 0.115, 0.76, [x, 0.34, 0], [0, 0, 0], material('#222b36', { metalness: 0.65 }), 'block', 24);
    cylinder(root, 'piston', 0.088, 0.088, 0.22, [x, 0.43, 0], [0, 0, 0], steel, 'block', 20);
    cylinder(root, 'spark-plug', 0.04, 0.04, 0.36, [x, 0.98, 0.02], [0, 0, 0], material('#edf3f8', { metalness: 0.8 }), 'ignition', 12);
    cylinder(root, 'coil', 0.075, 0.075, 0.2, [x, 1.22, 0.02], [0, 0, 0], blue, 'ignition', 16);
  }
  // Intake plenum and four runners.
  box(root, 'intake-plenum', [1.3, 0.28, 0.38], [0.04, 0.86, -0.83], blue, 'intake');
  for (let i = 0; i < 4; i++) {
    const x = -0.48 + i * 0.32;
    cylinder(root, 'intake-runner', 0.065, 0.065, 0.48, [x, 0.56, -0.69], [Math.PI / 3, 0, 0], blue, 'intake', 16);
    cylinder(root, 'injector', 0.045, 0.065, 0.24, [x, 0.65, 0.64], [Math.PI / 2, 0, 0], copper, 'fuel', 14);
  }
  cylinder(root, 'fuel-rail', 0.045, 0.045, 1.36, [0.04, 0.79, 0.77], [0, 0, Math.PI / 2], copper, 'fuel', 18);
  cylinder(root, 'camshaft', 0.075, 0.075, 1.48, [0, 1.17, 0.44], [0, 0, Math.PI / 2], steel, 'ignition', 20);
  return root;
}
function mountScene(canvas, kind) {
  if (!canvas || !('WebGLRenderingContext' in window)) return null;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' }); }
  catch (error) { return null; }
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(kind === 'car' ? 33 : 40, 1, 0.1, 80);
  camera.position.set(kind === 'car' ? 4.7 : 3.2, kind === 'car' ? 2.5 : 2.15, kind === 'car' ? 6 : 5.4);
  camera.lookAt(0, kind === 'car' ? 0.45 : 0.52, 0);
  lightScene(scene); addFloor(scene);
  const model = kind === 'car' ? buildCar() : buildEngine();
  model.position.y = 0.04; scene.add(model);
  if (kind === 'car') { model.rotation.y = -0.18; model.scale.setScalar(1.05); }
  else { model.rotation.y = -0.38; model.scale.setScalar(0.93); }
  const state = { renderer, scene, camera, model, canvas, kind, visible: false, dragging: false, px: 0, py: 0, yaw: model.rotation.y, pitch: 0, distance: camera.position.length(), selected: 'block', exploded: false, last: 0 };
  const container = canvas.closest(kind === 'car' ? '.hero-3d-wrap' : '.engine-stage');
  const loader = container?.querySelector('.scene-loading');
  try {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.14;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if (loader) loader.hidden = true;
  } catch (e) { if (loader) loader.textContent = '3D graphics are unavailable in this browser.'; }
  function resize() {
    const w = Math.max(1, canvas.clientWidth), h = Math.max(1, canvas.clientHeight);
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  const resizeObserver = new ResizeObserver(resize); resizeObserver.observe(canvas); resize();
  let scroll = 0;
  function onScroll() {
    if (kind !== 'car') return;
    const section = canvas.closest('.experience-hero');
    const top = section ? section.offsetTop : 0;
    const height = section ? section.offsetHeight : canvas.offsetHeight;
    scroll = clamp((scrollY - top) / (innerHeight + height), 0, 1);
  }
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });
  const raycaster = new THREE.Raycaster(); const pointer = new THREE.Vector2();
  function selectPart(part) {
    if (!part || kind !== 'engine') return;
    state.selected = part;
    const buttons = document.querySelectorAll('[data-part]');
    buttons.forEach(btn => { const active = btn.dataset.part === part; btn.classList.toggle('active', active); btn.setAttribute('aria-pressed', active ? 'true' : 'false'); });
    if (hotspotHost) hotspotHost.querySelectorAll('[data-hotspot-part]').forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.hotspotPart === part ? 'true' : 'false'));
    const details = {
      block: ['01', 'Engine block', 'Core structure shown as a simplified educational visualization.'],
      intake: ['02', 'Intake system', 'Simplified plenum and runner shapes; real layouts vary by engine.'],
      ignition: ['03', 'Ignition system', 'Illustrative spark-plug and coil components; exact configurations vary.'],
      fuel: ['04', 'Fuel delivery', 'Illustrative fuel rail and injector components; not a vehicle-specific system.']
    }[part];
    const stage = document.querySelector('.engine-info');
    if (stage && details) {
      stage.querySelector('[data-part-index]').textContent = details[0];
      stage.querySelector('[data-part-title]').textContent = details[1];
      stage.querySelector('[data-part-copy]').textContent = details[2];
    }
    rootParts(model, part);
  }
  function rootParts(group, part) {
    group.traverse(obj => {
      if (!obj.isMesh || !obj.userData.part || !obj.material?.emissive) return;
      obj.material.emissive.set(obj.userData.part === part ? '#064b82' : '#000000');
      obj.material.emissiveIntensity = obj.userData.part === part ? 0.8 : 0;
    });
  }
  const hotspotButtons = [];
  const hotspotHost = kind === 'engine' ? document.createElement('div') : null;
  if (hotspotHost) {
    hotspotHost.className = 'engine-hotspots';
    hotspotHost.setAttribute('role', 'group');
    hotspotHost.setAttribute('aria-label', 'Engine part hotspots');
    const points = [
      ['block', 'Engine block', [-0.6, 0.55, 0.45]],
      ['intake', 'Intake system', [0.1, 0.93, -0.85]],
      ['ignition', 'Ignition system', [0.12, 1.35, 0.15]],
      ['fuel', 'Fuel delivery', [0.28, 0.7, 0.78]]
    ];
    points.forEach(([part, label, position]) => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'engine-hotspot';
      button.dataset.hotspotPart = part; button.setAttribute('aria-label', 'Inspect ' + label);
      button.textContent = label;
      button.addEventListener('click', () => selectPart(part));
      hotspotHost.appendChild(button);
      hotspotButtons.push({ button, position });
    });
    container.appendChild(hotspotHost);
  }
  function updateHotspots() {
    if (!hotspotButtons.length) return;
    const left = canvas.offsetLeft, top = canvas.offsetTop, width = canvas.clientWidth, height = canvas.clientHeight;
    hotspotButtons.forEach(({ button, position }) => {
      const projected = model.localToWorld(new THREE.Vector3(...position)).project(camera);
      const visible = projected.z > -1 && projected.z < 1 && Math.abs(projected.x) < 0.96 && Math.abs(projected.y) < 0.94;
      button.hidden = !visible;
      if (visible) {
        button.style.left = (left + (projected.x + 1) * width / 2) + 'px';
        button.style.top = (top + (1 - projected.y) * height / 2) + 'px';
        button.classList.toggle('is-active', button.dataset.hotspotPart === state.selected);
      }
    });
  }
  if (kind === 'engine') {
    model.traverse(obj => { if (obj.isMesh && obj.userData.part) obj.userData.homePosition = obj.position.clone(); });
    document.querySelectorAll('[data-part]').forEach(btn => btn.addEventListener('click', () => selectPart(btn.dataset.part)));
    hotspotHost.querySelectorAll('[data-hotspot-part]').forEach(btn => btn.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); selectPart(btn.dataset.hotspotPart); }
    }));
    const explodeButton = container.querySelector('[data-engine-explode]');
    if (explodeButton) explodeButton.addEventListener('click', () => {
      state.exploded = !state.exploded;
      explodeButton.setAttribute('aria-pressed', state.exploded ? 'true' : 'false');
      explodeButton.classList.toggle('active', state.exploded);
    });
    selectPart('block');
    canvas.addEventListener('click', event => {
      const r = canvas.getBoundingClientRect(); pointer.x = ((event.clientX - r.left) / r.width) * 2 - 1; pointer.y = -((event.clientY - r.top) / r.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObject(model, true).find(item => item.object.userData.part);
      if (hit) selectPart(hit.object.userData.part);
    });
  }
  canvas.addEventListener('pointerdown', event => { state.dragging = true; state.px = event.clientX; state.py = event.clientY; canvas.setPointerCapture(event.pointerId); canvas.classList.add('is-dragging'); });
  canvas.addEventListener('pointermove', event => {
    if (!state.dragging) return;
    const dx = event.clientX - state.px, dy = event.clientY - state.py; state.px = event.clientX; state.py = event.clientY;
    state.yaw += dx * 0.008; state.pitch = clamp(state.pitch + dy * 0.004, -0.3, 0.35);
  });
  const stopDrag = () => { state.dragging = false; canvas.classList.remove('is-dragging'); };
  canvas.addEventListener('pointerup', stopDrag); canvas.addEventListener('pointercancel', stopDrag);
  canvas.addEventListener('keydown', event => {
    const key = event.key;
    if (key === 'ArrowLeft') state.yaw -= 0.12;
    else if (key === 'ArrowRight') state.yaw += 0.12;
    else if (key === 'ArrowUp') state.pitch = clamp(state.pitch - 0.06, -0.3, 0.35);
    else if (key === 'ArrowDown') state.pitch = clamp(state.pitch + 0.06, -0.3, 0.35);
    else if (key === '+' || key === '=') state.distance = clamp(state.distance - 0.35, kind === 'car' ? 4.4 : 3.4, kind === 'car' ? 10 : 8);
    else if (key === '-') state.distance = clamp(state.distance + 0.35, kind === 'car' ? 4.4 : 3.4, kind === 'car' ? 10 : 8);
    else return;
    event.preventDefault();
  });
  canvas.addEventListener('wheel', event => { event.preventDefault(); state.distance = clamp(state.distance + event.deltaY * 0.004, kind === 'car' ? 4.4 : 3.4, kind === 'car' ? 10 : 8); }, { passive: false });
  let frame = null;
  function animate(time) {
    if (!state.visible) { frame = null; return; }
    frame = requestAnimationFrame(animate);
    if (time - state.last < 30) return;
    state.last = time;
    if (!reduceMotion && !state.dragging) state.yaw += kind === 'car' ? 0.0007 : 0.00045;
    const scrollOrbit = kind === 'car' ? scroll * 0.38 : 0;
    model.rotation.y = state.yaw + scrollOrbit * 0.45;
    model.rotation.x = state.pitch;
    const base = kind === 'car' ? 6.2 : 5.5;
    const radius = state.distance || base;
    const cameraYaw = state.yaw + scrollOrbit;
    const cameraDistance = kind === 'car' ? radius - scroll * 0.45 : radius;
    const direction = new THREE.Vector3(Math.sin(cameraYaw) * cameraDistance * 0.7, (kind === 'car' ? 2.5 : 2.15) + state.pitch * 2 - scroll * 0.08, Math.cos(cameraYaw) * cameraDistance);
    camera.position.copy(direction); camera.lookAt(0, kind === 'car' ? 0.48 : 0.5, 0);
    if (kind === 'engine') {
      const offsets = { block: [0,0,0], intake: [0,0.52,-0.48], ignition: [0.38,0.48,0.16], fuel: [-0.42,0.18,0.48] };
      model.traverse(obj => {
        if (!obj.isMesh || !obj.userData.homePosition) return;
        const delta = state.exploded ? (offsets[obj.userData.part] || [0,0,0]) : [0,0,0];
        const target = obj.userData.homePosition.clone().add(new THREE.Vector3(...delta));
        obj.position.lerp(target, reduceMotion ? 1 : 0.16);
      });
      updateHotspots();
    }
    renderer.render(scene, camera);
  }
  const visibility = new IntersectionObserver(entries => {
    state.visible = entries[0].isIntersecting;
    if (state.visible) { resize(); if (frame === null) frame = requestAnimationFrame(animate); }
    else if (frame !== null) { cancelAnimationFrame(frame); frame = null; }
  }, { rootMargin: '120px' }); visibility.observe(canvas);
  return { dispose() { visibility.disconnect(); resizeObserver.disconnect(); if (frame !== null) cancelAnimationFrame(frame); renderer.dispose(); if (hotspotHost) hotspotHost.remove(); removeEventListener('scroll', onScroll); } };
}

async function initialize3D() {
  const canvases = Array.from(document.querySelectorAll('#car-scene,#engine-scene'));
  if (!canvases.length) return;
  try { THREE = await import('./vendor/three.module.min.js'); }
  catch (error) {
    canvases.forEach(canvas => {
      const message = canvas.closest('.hero-3d-wrap,.engine-stage')?.querySelector('.scene-loading');
      if (message) { message.hidden = false; message.textContent = '3D resources could not be loaded. Workshop information remains available below.'; }
      canvas.hidden = true;
    });
    return;
  }
  canvases.forEach(canvas => {
    const scene = mountScene(canvas, canvas.id === 'car-scene' ? 'car' : 'engine');
    if (!scene) {
      const message = canvas.closest('.hero-3d-wrap,.engine-stage')?.querySelector('.scene-loading');
      if (message) { message.hidden = false; message.textContent = 'WebGL is unavailable here. Workshop details and contact options remain available below.'; }
      canvas.hidden = true;
    }
  });
}
function initializeScrollStory() {
  const section = document.querySelector('.horizontal-story'); const rail = section?.querySelector('.story-rail');
  if (!section || !rail) return;
  let busy = false;
  function update() {
    busy = false;
    if (innerWidth <= 720) { rail.style.transform = ''; return; }
    const rect = section.getBoundingClientRect();
    const travel = Math.max(1, section.offsetHeight - innerHeight);
    const progress = clamp(-rect.top / travel, 0, 1);
    const max = Math.max(0, rail.scrollWidth - innerWidth);
    rail.style.transform = `translate3d(${-max * progress}px,0,0)`;
    section.style.setProperty('--story-progress', progress.toFixed(3));
  }
  function request() { if (!busy) { busy = true; requestAnimationFrame(update); } }
  addEventListener('scroll', request, { passive: true }); addEventListener('resize', request); update();
}
function initializeReveals() {
  const items = document.querySelectorAll('.reveal-section');
  if (!('IntersectionObserver' in window) || reduceMotion) { items.forEach(el => el.classList.add('is-visible')); return; }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  items.forEach(el => observer.observe(el));
}
function initializeGlobalMotion() {
  const bar = document.querySelector('.scroll-progress');
  const nav = document.querySelector('.nav');
  let pending = false;
  function measure() {
    pending = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    const pct = max > 0 ? scrollY / max * 100 : 0;
    if (bar) bar.style.width = `${pct}%`;
    if (nav) nav.classList.toggle('is-scrolled', scrollY > 24);
  }
  addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(measure); } }, { passive: true }); measure();
  if (!reduceMotion && matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.magnetic').forEach(el => {
      el.addEventListener('pointermove', event => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(event.clientX-r.left-r.width/2)*0.08}px,${(event.clientY-r.top-r.height/2)*0.08}px)`; });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }
}
function initializeGallery() {
  const dialog = document.createElement('dialog'); dialog.className = 'gallery-lightbox'; dialog.setAttribute('aria-label', 'Workshop media image viewer');
  dialog.innerHTML = '<button type="button" class="lightbox-close" aria-label="Close image viewer">×</button><img alt=""><p></p>';
  document.body.append(dialog);
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  document.addEventListener('click', e => {
    const button = e.target.closest('[data-gallery-open]'); if (!button) return;
    const image = dialog.querySelector('img'); image.src = button.dataset.src; image.alt = button.dataset.alt || 'Workshop media image';
    dialog.querySelector('p').textContent = button.dataset.caption || 'Workshop media library';
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
  });
}
function addPageTransition() {
  document.body.classList.add('page-entered');
}
document.addEventListener('DOMContentLoaded', () => {
  initialize3D(); initializeScrollStory(); initializeReveals(); initializeGlobalMotion(); initializeGallery(); addPageTransition();
});
