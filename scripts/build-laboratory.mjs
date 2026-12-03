import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const asset = join(root, 'public', 'laboratorios-assets', 'laboratory.wasm');
const scratch = mkdtempSync(join(tmpdir(), 'unheval-lab-'));
const binary = join(scratch, 'laboratory.wasm');

try {
  const result = spawnSync(process.env.LAB_ZIG || 'zig', [
    'c++', '-target', 'wasm32-freestanding', '-std=c++20', '-O2', '-nostdlib',
    '-fno-exceptions', '-fno-rtti', '-ffp-contract=off',
    '-Wl,--no-entry', '-Wl,--strip-all', '-fno-math-errno',
    ...['reset', 'tick', 'sample', 'finished'].map((name) => '-Wl,--export=lab_' + name),
    ...['exports', 'mechanics', 'fields', 'mathematics', 'elementary'].map((name) => 'native/laboratory/' + name + '.cpp'),
    '-o', binary,
  ], { cwd: root, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error('Falló la compilación del motor C++.');
  const bytes = readFileSync(binary);
  const module = new WebAssembly.Module(bytes);
  if (WebAssembly.Module.imports(module).length) {
    throw new Error('El motor WebAssembly debe ser autónomo.');
  }
  if (process.argv.includes('--check')) {
    if (!readFileSync(asset).equals(bytes)) throw new Error('Actualiza el binario del laboratorio.');
  } else {
    writeFileSync(asset, bytes);
  }
  console.log('Motor del laboratorio verificado (' + bytes.length + ' bytes).');
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
