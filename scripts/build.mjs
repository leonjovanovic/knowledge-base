/* Copies app/ to dist/ and fills in the version and the list of files for offline use.
   Booklets that aren't moved into the app yet go along: the pages of every folder in booklets/, without their build files.
   In dist/ the app is not in app/ any more, so the paths between the two are changed here. */
import { createHash } from 'node:crypto';
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const root = join(import.meta.dirname, '..');
const source = join(root, 'app');
const target = join(root, 'dist');

await rm(target, { recursive: true, force: true });
await cp(source, target, { recursive: true, filter: path => !path.endsWith('.DS_Store') });

/* Changes a path in a file, and stops when the path isn't there, because then the page would be broken online. */
const move = (name, text, from, to) => {
  if (!text.includes(from)) throw new Error(`${name}: ${from} not found`);
  return text.replaceAll(from, to);
};
const outside = join(root, 'booklets');
for (const folder of await readdir(outside, { withFileTypes: true })) {
  if (!folder.isDirectory()) continue;
  await mkdir(join(target, 'booklets', folder.name), { recursive: true });
  for (const page of (await readdir(join(outside, folder.name))).filter(name => name.endsWith('.html'))) {
    const text = await readFile(join(outside, folder.name, page), 'utf8');
    await writeFile(join(target, 'booklets', folder.name, page), move(page, text, '../../app/', '../../'));
  }
}
const list = join(target, 'js/home/booklets.js');
await writeFile(list, move('booklets.js', await readFile(list, 'utf8'), "page: '../booklets/", "page: 'booklets/"));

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
for (const page of files.filter(file => file.endsWith('.html') && !file.startsWith('booklets/'))) await fill(page, text => text.replace('__VERSION__', version));
await fill('sw.js', text => text.replace('__VERSION__', version).replace(`['__FILES__']`, JSON.stringify(offline)));

console.log(`Version ${version}, ${offline.length} files for offline use`);
