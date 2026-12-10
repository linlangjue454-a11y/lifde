import { cp, mkdir, readFile, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = join(root, 'lx', 'business', 'dist');
const output = join(root, 'dist');

// Validate the source before replacing the generated directory at the repo root.
await readFile(join(source, 'index.html'), 'utf8');
if (dirname(output) !== root.replace(/[\\/]$/, '')) {
  throw new Error('Refusing to replace a directory outside the repository root');
}
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true });
console.log('Static site prepared at dist/');
