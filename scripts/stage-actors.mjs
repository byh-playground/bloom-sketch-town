import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { buildClassic } from '../.browser-kit/browser-build.mjs';

const { build } = createRequire(new URL('../.browser-kit/browser-build.mjs', import.meta.url))('esbuild');
const outDir = resolve(process.argv[2]);
const path = resolve(outDir, 'source/bootstrap.js');
const source = await readFile(path, 'utf8');
const list = source.match(/const SOURCES = \[((?:\s*'source\/[\w./-]+\.js',)+\s*)\];/u);
if (!list) throw Error('Missing ordered source scripts');
const files = [...list[1].matchAll(/'([^']+)'/gu)].map((match) => match[1]);
const bundle = await buildClassic({ outDir, build, files });
const bytes = await readFile(resolve(outDir, bundle));
const integrity = 'sha256-' + createHash('sha256').update(bytes).digest('base64');
const staged = source.replace(list[0], 'const SOURCES = [' + JSON.stringify(bundle) + '];')
  .replace('const ACTOR_INTEGRITY = null;', 'const ACTOR_INTEGRITY = ' + JSON.stringify(integrity) + ';');
if (!staged.includes(integrity)) throw Error('Missing classic integrity binding');
await writeFile(path, staged);
