/* Copies app/ to dist/ and fills in the version and the list of files for offline use. */
import { createHash } from 'node:crypto';
import { cp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const root = join(import.meta.dirname, '..');
const source = join(root, 'app');
const target = join(root, 'dist');

await rm(target, { recursive: true, force: true });
await cp(source, target, { recursive: true, filter: path => !path.endsWith('.DS_Store') });

const entries = await readdir(target, { recursive: true, withFileTypes: true });
const files = entries
  .filter(entry => entry.isFile())
  .map(entry => relative(target, join(entry.parentPath, entry.name)).split(sep).join('/'))
  .sort();

const hash = createHash('sha256');
for (const file of files) hash.update(file).update(await readFile(join(target, file)));
const version = hash.digest('hex').slice(0, 10);

const offline = files.filter(file => file !== 'sw.js' && !file.endsWith('.txt'));
const fill = async (name, change) => {
  const path = join(target, name);
  const before = await readFile(path, 'utf8');
  const after = change(before);
  if (after === before) throw new Error(`${name}: nothing to fill in`);
  await writeFile(path, after);
};
for (const page of files.filter(file => file.endsWith('.html'))) await fill(page, text => text.replace('__VERSION__', version));
await fill('sw.js', text => text.replace('__VERSION__', version).replace(`['__FILES__']`, JSON.stringify(offline)));

console.log(`Version ${version}, ${offline.length} files for offline use`);
