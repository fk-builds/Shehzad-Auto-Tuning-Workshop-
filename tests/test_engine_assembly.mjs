import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as THREE from '../site/vendor/three.module.min.js';

const source = fs.readFileSync(new URL('../site/experience.js', import.meta.url), 'utf8');
const start = source.indexOf('const clamp =');
const end = source.indexOf('function mountScene(');
assert(start >= 0 && end > start, 'engine model factory and geometry helpers must remain available');
const model = new Function('THREE', source.slice(start, end) + '\nreturn buildEngine();')(THREE);
const parts = model.userData.parts;
for (const name of ['block', 'head', 'pistons', 'crankshaft', 'valves', 'spark-plugs', 'injectors', 'throttle', 'scanner', 'cleaning']) {
  assert(parts[name]?.isGroup, `missing grouped model component: ${name}`);
  assert(parts[name].children.length > 0, `component group has no 3D meshes: ${name}`);
  assert(parts[name].userData.title && parts[name].userData.description, `component needs technical inspection copy: ${name}`);
}
assert.equal(model.userData.journals.length, 4, 'inline-four assembly should have four piston/throw linkages');
assert.equal(model.userData.valves.length, 8, 'illustrative four-cylinder head should expose intake/exhaust valve pairs');
assert(model.userData.butterfly?.isMesh, 'throttle butterfly should be a real mesh');
assert(model.userData.droplets?.children.length >= 8, 'cleaning concept should have animated educational flow geometry');
for (const [id, group] of Object.entries(parts)) {
  const offset = model.userData.explodeVectors[id];
  assert(offset?.length === 3 && offset.every(Number.isFinite), `component needs a defined assembly-axis explode vector: ${id}`);
  assert(group.children.some(child => child.isMesh || child.isGroup), `component is empty: ${id}`);
}
console.log('3D assembly geometry QA passed:', Object.keys(parts).length, 'component groups, 4 cylinder linkages, 8 valves, throttle plate, scanner and cleaning-flow meshes.');
