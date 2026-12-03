import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const bytes = await readFile(new URL('../public/laboratorios-assets/laboratory.wasm', import.meta.url));
const { instance } = await WebAssembly.instantiate(bytes);
const { lab_reset, lab_tick, lab_sample, lab_finished, memory } = instance.exports;

function read(x = 0) {
  return Array.from(new Float64Array(memory.buffer, lab_sample(x), 6));
}

function close(actual, expected, tolerance = 1e-7) {
  assert.ok(Math.abs(actual - expected) <= tolerance, 'Se esperaba ' + expected + ', se obtuvo ' + actual);
}

function advance(seconds) {
  const steps = Math.round(seconds * 20);
  for (let step = 0; step < steps; step++) lab_tick(seconds / steps);
}

lab_reset(0, 20, 45, 0);
advance(5);
assert.equal(lab_finished(), 1);
close(read()[0], 400 / 9.81, 2e-5);
const idealRange = read()[0];
lab_reset(0, 20, 45, .025);
advance(5);
assert.ok(read()[0] < idealRange);

lab_reset(1, 1.5, 12, 0);
const originalEnergy = read()[4];
advance(12);
close(read()[4], originalEnergy);
lab_reset(1, 1.5, 12, 3.5);
advance(6);
assert.ok(read()[4] < originalEnergy / 100);

lab_reset(2, 1, 1, 1);
advance(8);
close(read()[2], 1.3, 7e-4);
assert.ok(read()[4] < 0);
lab_reset(2, 1, 1.5, 1);
assert.ok(read()[4] > 0);

lab_reset(3, 1.5, 1, 2.4);
const originalMomentum = read()[4];
const collisionEnergy = read()[5];
advance(3);
close(read()[3], 1.92);
close(read()[4], originalMomentum);
close(read()[5], collisionEnergy);
lab_reset(3, 1.5, 0, 2.4);
advance(3);
close(read()[2], read()[3]);
assert.ok(read()[5] < collisionEnergy);

lab_reset(4, 5, 200, 6);
close(read()[2], 1);
close(read(1)[0], 6 * (1 - Math.exp(-1)));

lab_reset(5, 1.8, 180, 1);
close(read(2)[2], 0);
close(read(2)[3], 0);
lab_reset(5, 1.8, 0, 1);
close(read(2)[3], 2);

lab_reset(6, 6, 14, 0);
close(read()[1], 10.5);
close(read(-4)[1], -12);
assert.equal(read(-6)[5], 1);

lab_reset(7, .16, 80, 10);
close(read(0)[0], 80);
close(read(1)[0], 10);
close(read(.5)[0], 20);
advance(12);
close(read(.5)[0], 45, 1e-5);

lab_reset(8, 8, 1, 1);
close(read(2)[3], 9);
const coarseError = Math.abs(read(2)[4]);
lab_reset(8, 32, 1, 1);
close(coarseError / Math.abs(read(2)[4]), 16);

lab_reset(9, 20, .5, 12);
close(Array.from({ length: 21 }, (_, index) => read(index)[0]).reduce((a, b) => a + b, 0), 1);
close(read(10)[1], 10);
close(read(10)[3], .2517223358154297);
lab_reset(9, 5, .1, 40);
close(read(0)[3], 0);

console.log('Validados los diez modelos C++: fórmulas, conservación, convergencia y casos límite.');
