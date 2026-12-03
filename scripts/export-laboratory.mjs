import { spawnSync } from 'node:child_process';
import { cpSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const app = join('apps', 'simulators');
const result = spawnSync(process.execPath, [
  join(root, 'node_modules', 'next', 'dist', 'bin', 'next'), 'build', app, '--webpack',
], { cwd: root, stdio: 'inherit' });
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
cpSync(join(root, app, 'out'), join(root, 'dist', 'simuladores'), { recursive: true });
