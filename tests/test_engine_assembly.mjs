import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const homepage = fs.readFileSync(new URL('index.html', root), 'utf8');
const technology = fs.readFileSync(new URL('technology/index.html', root), 'utf8');
const experience = fs.readFileSync(new URL('site/experience.js', root), 'utf8');
const gallery = fs.readFileSync(new URL('components/ui/workshop-gallery.tsx', root), 'utf8');

for (const [name, html] of [['homepage', homepage], ['technology', technology]]) {
  assert(!html.includes('car-scene'), `${name} should not contain the former 3D car canvas`);
  assert(!html.includes('engine-scene'), `${name} should not contain the former 3D engine canvas`);
  assert(!html.includes('engine-lab'), `${name} should not contain the former 3D engine section`);
}
assert(!experience.includes('WebGLRenderer'), 'public motion helpers must not initialize WebGL');
assert(!experience.includes('initialize3D'), 'public motion helpers must not mount 3D scenes');
assert(!gallery.includes('THREE.'), 'workshop gallery must remain flat 2D');
assert(!gallery.includes('WebGL'), 'workshop gallery must not require WebGL');
console.log('3D removal QA passed: homepage and technology route are scene-free; gallery remains 2D.');
