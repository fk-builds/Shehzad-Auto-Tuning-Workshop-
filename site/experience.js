let THREE = null;

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const accentColor = () => getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#aff33e';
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
function addFloor(scene, accent) {
  const floor = new THREE.Mesh(new THREE.CircleGeometry(5.2, 72), material('#10151c', { roughness: 0.78, metalness: 0.12 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.025; floor.receiveShadow = true; scene.add(floor);
  const grid = new THREE.GridHelper(12, 30, accent, '#252b34'); grid.position.y = -0.012;
  grid.material.transparent = true; grid.material.opacity = 0.23; scene.add(grid);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.009, 6, 120), new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.3 }));
  ring.rotation.x = Math.PI / 2; ring.position.y = 0.01; scene.add(ring);
}
function lightScene(scene, accent) {
  scene.add(new THREE.HemisphereLight('#d9e7ff', '#11151d', 2.05));
  const key = new THREE.DirectionalLight('#f4f7ff', 3.2); key.position.set(4, 7, 5); scene.add(key);
  const accentLight = new THREE.PointLight(accent, 10, 11, 2); accentLight.position.set(-3, 2.1, -2); scene.add(accentLight);
  const rim = new THREE.PointLight('#b7d7ff', 18, 10, 2); rim.position.set(1, 2.3, 3); scene.add(rim);
}
function buildCar() {
  const root = new THREE.Group(); root.name = 'original-procedural-car-visualization';
  const bodyMat = material('#17283c', { metalness: 0.82, roughness: 0.23, clearcoat: 0.75 });
  const glassMat = material('#07121f', { metalness: 0.66, roughness: 0.14, transparent: true, opacity: 0.94 });
  const tireMat = material('#090b0f', { metalness: 0.05, roughness: 0.84 });
  const rimMat = material('#9da9b7', { metalness: 0.92, roughness: 0.24 });
  const glowMat = new THREE.MeshStandardMaterial({ color: accentColor(), emissive: accentColor(), emissiveIntensity: 2.8, metalness: 0.35, roughness: 0.2 });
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
    cylinder(root, 'wheel-hub', 0.075, 0.075, 0.24, [x, 0.36, z + side * 0.02], [Math.PI / 2, 0, 0], material(accentColor(), { emissive: accentColor(), emissiveIntensity: 0.22 }), 'wheels', 16);
  }));
  return root;
}
function buildEngine() {
  // Original parametric inline-four instructional assembly; dimensions are schematic, not a vehicle-specific CAD fitment.
  const root = new THREE.Group(); root.name = 'original-parametric-inline-four-engine-assembly';
  const parts = {};
  const blockMat = material('#596777', { metalness: 0.82, roughness: 0.3 });
  const steel = material('#c8d2dc', { metalness: 0.94, roughness: 0.2 });
  const darkSteel = material('#394553', { metalness: 0.88, roughness: 0.25 });
  const blue = material('#147ed0', { metalness: 0.66, roughness: 0.22, emissive: '#062b4c', emissiveIntensity: 0.22 });
  const copper = material('#c8793b', { metalness: 0.85, roughness: 0.24 });
  const ceramic = material('#e4e8ed', { metalness: 0.28, roughness: 0.23 });
  const makePart = (id, title, description, position=[0,0,0]) => {
    const group = new THREE.Group(); group.name = title; group.position.set(...position); group.userData.part=id; group.userData.title=title; group.userData.description=description; parts[id]=group; root.add(group); return group;
  };
  const crankY = 0.05, pitch = 0.39, xs = [-0.585,-0.195,0.195,0.585];
  const block = makePart('block','Engine block','Cast structure surrounding four cylinder bores and supporting the crankshaft. This is a generic educational inline-four layout.');
  box(block,'crankcase',[1.72,0.94,0.94],[0,0.12,0],blockMat,'block');
  for(let i=0;i<4;i++){
    const x=xs[i];
    cylinder(block,'cylinder-liner',0.153,0.153,0.76,[x,0.61,0],[0,0,0],material('#1b252f',{metalness:0.72,roughness:0.3}), 'block',32);
    // Exterior cooling ribs communicate a cast engine form without claiming a production engine casting.
    for(let r=0;r<3;r++) box(block,'block-rib',[0.08,0.035,0.92],[x-0.13+r*0.13,-0.25,0],darkSteel,'block');
  }
  const head = makePart('head','Cylinder head','Closes the cylinder bores and carries the valve gear, spark plugs and fuel injectors.');
  box(head,'cylinder-head-casting',[1.72,0.3,1.02],[0,1.13,0],steel,'head');
  box(head,'cam-cover',[1.58,0.12,0.65],[0,1.37,0],blue,'head');
  const pistons=makePart('pistons','Pistons','Pistons travel inside the cylinder bores and transfer combustion force through connecting rods to the crankshaft.');
  const rods=makePart('crankshaft','Crankshaft & connecting rods','The crankshaft converts reciprocating piston motion into rotation. Four crank throws are spaced to illustrate an inline-four assembly.');
  const crank=cylinder(rods,'crank-main-shaft',0.075,0.075,1.72,[0,crankY,0],[0,0,Math.PI/2],darkSteel,'crankshaft',32);
  const journals=[];
  for(let i=0;i<4;i++){
    const x=xs[i], phase=(i===0||i===3)?0:Math.PI;
    const pg=new THREE.Group();pg.position.set(x,0,0);pg.userData.part='pistons';pistons.add(pg);
    cylinder(pg,'piston-skirt',0.132,0.14,0.18,[0,0.67,0],[0,0,0],steel,'pistons',32);
    cylinder(pg,'piston-crown',0.129,0.129,0.045,[0,0.78,0],[0,0,0],ceramic,'pistons',32);
    for(let ring=0;ring<3;ring++) cylinder(pg,'piston-ring',0.142,0.142,0.012,[0,0.72+ring*0.035,0],[0,0,0],copper,'pistons',32);
    // Rods follow piston pins toward their matching offset crank pins.
    const rod=cylinder(rods,'connecting-rod',0.035,0.052,0.43,[x,0.35,0],[0,0,0],steel,'crankshaft',16);
    rod.rotation.z=phase===0?0.10:-0.10;
    const throwGroup=new THREE.Group();throwGroup.position.set(x,crankY,0);throwGroup.userData.phase=phase;throwGroup.userData.part='crankshaft';rods.add(throwGroup);
    cylinder(throwGroup,'crank-web',0.12,0.12,0.16,[0,0.03,0],[Math.PI/2,0,0],darkSteel,'crankshaft',24);
    cylinder(throwGroup,'crank-pin',0.052,0.052,0.23,[0,0.105,0],[Math.PI/2,0,0],steel,'crankshaft',20);
    journals.push({piston:pg,rod,throwGroup,phase});
  }
  rods.userData.journals=journals; rods.userData.mainShaft=crank;
  const valvePart=makePart('valves','Valves & camshafts','Intake and exhaust valves open and close the ports. The camshafts are illustrative; actual valve timing and layouts differ.');
  const valves=[];
  for(let i=0;i<4;i++){
    const x=xs[i];
    for(let side=0;side<2;side++){
      const z=side===0?-0.27:0.27, vg=new THREE.Group();vg.position.set(x,1.0,z);vg.userData.part='valves';valvePart.add(vg);
      cylinder(vg,side?'exhaust-valve-stem':'intake-valve-stem',0.018,0.018,0.24,[0,0.13,0],[0,0,0],steel,'valves',12);
      cylinder(vg,'valve-head',0.07,0.035,0.035,[0,0,0],[0,0,0],copper,'valves',20);
      valves.push({group:vg,phase:i*Math.PI/2+side*Math.PI});
    }
  }
  const cams=[];
  for(const z of [-0.27,0.27]){
    const cam=cylinder(valvePart,'camshaft',0.052,0.052,1.72,[0,1.52,z],[0,0,Math.PI/2],darkSteel,'valves',24);cams.push(cam);
    for(let i=0;i<4;i++) cylinder(valvePart,'cam-lobe',0.083,0.083,0.095,[xs[i],1.52,z],[0,0,0],steel,'valves',18);
  }
  const plugs=makePart('spark-plugs','Spark plugs','Spark plugs create a timed ignition spark in a gasoline engine. Heat range, gap and fit are vehicle-specific.');
  const injectors=makePart('injectors','Fuel injectors','Injectors meter fuel into the intake port in this generic port-injection illustration.');
  for(let i=0;i<4;i++){
    const x=xs[i];
    cylinder(plugs,'spark-plug-hex',0.045,0.052,0.16,[x,1.48,0],[0,0,0],steel,'spark-plugs',6);
    cylinder(plugs,'spark-plug-ceramic',0.026,0.026,0.2,[x,1.66,0],[0,0,0],ceramic,'spark-plugs',16);
    cylinder(plugs,'spark-electrode',0.012,0.012,0.055,[x,1.32,0],[0,0,0],copper,'spark-plugs',10);
    cylinder(injectors,'injector-body',0.045,0.06,0.25,[x,1.0,0.53],[Math.PI/2,0,0],copper,'injectors',18);
    cylinder(injectors,'injector-connector',0.05,0.05,0.08,[x,1.0,0.69],[Math.PI/2,0,0],blue,'injectors',16);
  }
  cylinder(injectors,'fuel-rail',0.055,0.055,1.62,[0,1.0,0.72],[0,0,Math.PI/2],copper,'injectors',24);
  const intake=makePart('throttle','Throttle body & intake','Air enters through the throttle body. Its butterfly plate regulates airflow; this illustration is not a live vehicle reading.');
  box(intake,'intake-plenum',[1.42,0.24,0.3],[0,0.94,-0.72],blue,'throttle');
  for(let i=0;i<4;i++) cylinder(intake,'intake-runner',0.07,0.07,0.52,[xs[i],0.68,-0.62],[Math.PI/3,0,0],blue,'throttle',20);
  const throttlePipe=cylinder(intake,'throttle-housing',0.19,0.19,0.32,[0,0.95,-1.0],[Math.PI/2,0,0],darkSteel,'throttle',32);
  const butterfly=new THREE.Mesh(new THREE.CircleGeometry(0.17,32),copper);butterfly.name='butterfly-valve';butterfly.position.set(0,0.95,-0.84);butterfly.userData.part='throttle';intake.add(butterfly);intake.userData.butterfly=butterfly;
  const scanner=makePart('scanner','Diagnostic scanner','A generic scan-tool form represents computerized diagnostics only. This model does not connect to a vehicle or display real fault data.',[1.4,0.15,0.7]);
  box(scanner,'scanner-body',[0.38,0.56,0.12],[0,0.3,0],material('#1a2532',{metalness:0.3,roughness:0.3}),'scanner');
  box(scanner,'scanner-screen',[0.28,0.18,0.015],[0,0.43,0.068],material('#52b8ff',{emissive:'#168bff',emissiveIntensity:1.2,metalness:0.1,roughness:0.2}),'scanner');
  cylinder(scanner,'scanner-cable',0.025,0.025,0.36,[0,-0.08,-0.16],[Math.PI/4,0,0],darkSteel,'scanner',12);
  const service=makePart('cleaning','Illustrative injector cleaning','Concept-only view of an injector nozzle and particulate flow. It does not depict or claim a proprietary workshop cleaning procedure.');
  cylinder(service,'cleaning-injector',0.075,0.055,0.56,[0,0.45,0],[0,0,0],copper,'cleaning',24);
  cylinder(service,'cleaning-nozzle',0.035,0.06,0.14,[0,0.1,0],[0,0,0],steel,'cleaning',20);
  const droplets=new THREE.Group();droplets.name='illustrative-cleaning-flow';
  const dropMat=new THREE.MeshBasicMaterial({color:accentColor(),transparent:true,opacity:0.7});
  for(let i=0;i<13;i++){const d=new THREE.Mesh(new THREE.SphereGeometry(0.018+(i%3)*0.006,8,8),dropMat);d.position.set(Math.sin(i*2.4)*0.11,-0.05-(i%5)*0.13,Math.cos(i*1.8)*0.08);d.userData.seed=i;droplets.add(d);}
  service.add(droplets);service.userData.droplets=droplets;
  root.userData.parts=parts;root.userData.journals=journals;root.userData.valves=valves;root.userData.cams=cams;root.userData.butterfly=butterfly;root.userData.droplets=droplets;
  root.userData.explodeVectors={block:[0,-0.25,0],head:[0,0.62,0],pistons:[0,0.92,0],crankshaft:[0,-0.8,0],valves:[0,1.1,-0.24],'spark-plugs':[0,1.32,0],injectors:[0,0.8,0.48],throttle:[0,0.05,-0.9],scanner:[1.2,0.3,0.7],cleaning:[-1.2,0.2,0.4]};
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
  const accent = accentColor();
  lightScene(scene, accent); addFloor(scene, accent);
  const model = kind === 'car' ? buildCar() : buildEngine();
  model.position.y = 0.04; scene.add(model);
  if (kind === 'car') { model.rotation.y = -0.18; model.scale.setScalar(1.05); }
  else { model.rotation.y = -0.38; model.scale.setScalar(0.93); }
  const state = { renderer, scene, camera, model, canvas, kind, visible: false, dragging: false, px: 0, py: 0, yaw: model.rotation.y, pitch: 0, distance: camera.position.length(), selected: 'block', exploded: false, explodeAmount: 0, scrollProgress: 0, manualReset: false, isolated: false, cycle: false, airflow: false, cleaning: false, last: 0 };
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
    const section = canvas.closest(kind === 'car' ? '.experience-hero' : '.engine-lab');
    if (!section) return;
    const rect = section.getBoundingClientRect();
    if (kind === 'car') scroll = clamp((scrollY - section.offsetTop) / (innerHeight + section.offsetHeight), 0, 1);
    else if (!(window.gsap && window.ScrollTrigger && !reduceMotion)) { state.manualReset=false;state.scrollProgress = clamp((innerHeight * 0.35 - rect.top) / Math.max(1, rect.height - innerHeight * 0.65), 0, 1); }
  }
  onScroll();
  if (kind === 'engine' && window.gsap && window.ScrollTrigger && !reduceMotion) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.to(state,{scrollProgress:1,ease:'none',scrollTrigger:{trigger:canvas.closest('.engine-lab'),start:'top top',end:'bottom bottom',scrub:0.35,invalidateOnRefresh:true,onUpdate:()=>{if(state.manualReset)state.manualReset=false;}}});
  } else addEventListener('scroll', onScroll, { passive: true });
  const raycaster = new THREE.Raycaster(); const pointer = new THREE.Vector2();
  function selectPart(part) {
    if (!part || kind !== 'engine') return;
    state.selected = part;
    const buttons = document.querySelectorAll('[data-part]');
    buttons.forEach(btn => { const active = btn.dataset.part === part; btn.classList.toggle('active', active); btn.setAttribute('aria-pressed', active ? 'true' : 'false'); });
    if (hotspotHost) hotspotHost.querySelectorAll('[data-hotspot-part]').forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.hotspotPart === part ? 'true' : 'false'));
    const details = model.userData.parts?.[part] ? [String(Object.keys(model.userData.parts).indexOf(part)+1).padStart(2,'0'), model.userData.parts[part].userData.title, model.userData.parts[part].userData.description] : null;
    const stage = document.querySelector('.engine-info');
    if (stage && details) {
      stage.querySelector('[data-part-index]').textContent = details[0];
      stage.querySelector('[data-part-title]').textContent = details[1];
      stage.querySelector('[data-part-copy]').textContent = details[2];
    }
    rootParts(model, part);
    Object.entries(model.userData.parts || {}).forEach(([key,group]) => { group.visible = state.isolated ? key === part : (!['scanner','cleaning'].includes(key) || key === part); });
  }
  function rootParts(group, part) {
    group.traverse(obj => {
      if (!obj.isMesh || !obj.userData.part || !obj.material?.emissive) return;
      obj.material.emissive.set(obj.userData.part === part ? accentColor() : '#000000');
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
      ['head', 'Cylinder head', [0, 1.22, 0.55]], ['pistons', 'Pistons', [-0.39, 0.75, 0.12]],
      ['crankshaft', 'Crankshaft', [0.4, 0.05, 0.42]], ['valves', 'Valves', [-0.2, 1.14, -0.25]],
      ['spark-plugs', 'Spark plugs', [0.2, 1.64, 0.1]], ['injectors', 'Fuel injectors', [-0.2, 1, 0.7]],
      ['throttle', 'Throttle body', [0, 0.95, -1.05]], ['scanner', 'Diagnostic scanner', [1.3, 0.45, 0.72]]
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
    Object.values(model.userData.parts || {}).forEach(group => { group.userData.homePosition = group.position.clone(); });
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
    const resetButton=container.querySelector('[data-engine-reset]');
    if(resetButton)resetButton.addEventListener('click',()=>{state.yaw=-0.38;state.pitch=0;state.distance=5.5;state.exploded=false;state.explodeAmount=0;state.scrollProgress=0;state.manualReset=true;state.isolated=false;state.cycle=false;state.airflow=false;state.cleaning=false;state.model.rotation.set(0,-0.38,0);Object.entries(model.userData.parts).forEach(([id,g])=>g.visible=!['scanner','cleaning'].includes(id));container.querySelectorAll('[data-engine-explode],[data-engine-isolate],[data-engine-cycle],[data-engine-airflow],[data-engine-cleaning]').forEach(b=>{b.setAttribute('aria-pressed','false');b.classList.remove('active');});selectPart('block');});
    const isolateButton=container.querySelector('[data-engine-isolate]');
    if(isolateButton)isolateButton.addEventListener('click',()=>{state.isolated=!state.isolated;isolateButton.setAttribute('aria-pressed',String(state.isolated));isolateButton.classList.toggle('active',state.isolated);Object.entries(model.userData.parts).forEach(([id,g])=>g.visible=state.isolated?id===state.selected:(!['scanner','cleaning'].includes(id)||id===state.selected));});
    const cycleButton=container.querySelector('[data-engine-cycle]');
    if(cycleButton)cycleButton.addEventListener('click',()=>{state.cycle=!state.cycle;cycleButton.setAttribute('aria-pressed',String(state.cycle));cycleButton.classList.toggle('active',state.cycle);});
    const airButton=container.querySelector('[data-engine-airflow]');
    if(airButton)airButton.addEventListener('click',()=>{state.airflow=!state.airflow;airButton.setAttribute('aria-pressed',String(state.airflow));airButton.classList.toggle('active',state.airflow);selectPart('throttle');});
    const cleanButton=container.querySelector('[data-engine-cleaning]');
    if(cleanButton)cleanButton.addEventListener('click',()=>{state.cleaning=!state.cleaning;cleanButton.setAttribute('aria-pressed',String(state.cleaning));cleanButton.classList.toggle('active',state.cleaning);selectPart('cleaning');});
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
  canvas.addEventListener('wheel', event => { if(kind==='engine'&&!event.ctrlKey)return;event.preventDefault();state.distance=clamp(state.distance+event.deltaY*0.004,kind==='car'?4.4:3.4,kind==='car'?10:8); }, { passive: false });
  if(kind==='engine')container.querySelectorAll('[data-engine-zoom]').forEach(btn=>btn.addEventListener('click',()=>{state.distance=clamp(state.distance+(btn.dataset.engineZoom==='in'?-0.45:0.45),3.4,8);}));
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
      // Scroll-driven exploded assembly: each coherent subsystem moves along its real mating axis.
      const p=state.scrollProgress, scrollExplode=state.manualReset?0:p<0.2?clamp(p/0.2,0,1):p>0.72?clamp((1-p)/0.28,0,1):1;
      const amount=state.exploded?1:(reduceMotion?0:scrollExplode);state.explodeAmount+=(amount-state.explodeAmount)*(reduceMotion?1:0.12);
      Object.entries(model.userData.parts||{}).forEach(([id,group])=>{const home=group.userData.homePosition||new THREE.Vector3();const delta=model.userData.explodeVectors[id]||[0,0,0];group.position.lerp(home.clone().add(new THREE.Vector3(delta[0]*state.explodeAmount,delta[1]*state.explodeAmount,delta[2]*state.explodeAmount)),reduceMotion?1:0.16);});
      const phase=(time*0.001)%4, cycleAngle=phase/4*Math.PI*4, crankRadius=0.105, rodLength=0.43;
      (model.userData.journals||[]).forEach(({piston,rod,throwGroup,phase:offset})=>{const a=cycleAngle+offset;if(state.cycle){const travel=crankRadius*Math.cos(a)+Math.sqrt(rodLength*rodLength-crankRadius*crankRadius*Math.sin(a)*Math.sin(a))-(crankRadius+rodLength);piston.position.y=travel;rod.position.y=0.37+travel*0.5;rod.rotation.z=-Math.asin(crankRadius/rodLength*Math.sin(a));throwGroup.rotation.x=a;}else{piston.position.y=0;rod.position.y=0.37;rod.rotation.z=0;throwGroup.rotation.x=0;}});
      (model.userData.valves||[]).forEach(({group,phase:offset})=>{group.position.y=state.cycle?1.0+Math.max(0,Math.sin(cycleAngle*0.5+offset))*0.07:1.0;});
      if(model.userData.butterfly)model.userData.butterfly.rotation.x=state.airflow?Math.sin(time*0.0014)*0.56:0;
      const drops=model.userData.droplets;if(drops)drops.children.forEach(d=>{d.visible=state.cleaning;if(state.cleaning)d.position.y=-0.04-((time*0.00035+d.userData.seed*0.13)%0.8);});
      const phaseNames=['INTAKE','COMPRESSION','POWER','EXHAUST'],cycleLabel=container.querySelector('[data-cycle-phase]');if(cycleLabel)cycleLabel.textContent=state.cycle?phaseNames[Math.floor(phase)%4]:'EDUCATIONAL FOUR-STROKE CYCLE';
      const timelineLabel=container.querySelector('[data-sequence-step]');if(timelineLabel){const sequence=['01 ENGINE ASSEMBLY','02 EXPLODED COMPONENTS','03 COMPONENT ANATOMY','04 DIAGNOSTIC CONCEPT','05 INJECTOR CLEANING','06 AIRFLOW & IGNITION','07 REASSEMBLY','08 WORKSHOP INTRODUCTION','09 SERVICES & CONTACT'];timelineLabel.textContent=sequence[Math.min(sequence.length-1,Math.floor(state.scrollProgress*sequence.length))];}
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
  const pageItems = document.querySelectorAll('main .sec, main .detail-hero, main .tech-route, main .work-media-wrap, main .booking-route, main .legal-copy, main .reviews-section');
  pageItems.forEach(el => el.classList.add('editorial-reveal'));
  const items = document.querySelectorAll('.reveal-section,.editorial-reveal');
  if (!('IntersectionObserver' in window) || reduceMotion) { items.forEach(el => el.classList.add('is-visible')); return; }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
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
