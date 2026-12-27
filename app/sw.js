/* Keeps every file on the device. The build fills in the version and the list of files. */
const VERSION = '__VERSION__';
const FILES = ['__FILES__'];
const PREFIX = 'knowledge-base-';
const CACHE = PREFIX + VERSION;

async function save() {
  const cache = await caches.open(CACHE);
  await Promise.all(FILES.map(async file => {
    const response = await fetch(`${file}?v=${VERSION}`, { cache: 'reload' });
    if (!response.ok) throw new Error(`${file}: ${response.status}`);
    await cache.put(file, response);
  }));
  await self.skipWaiting();
}

async function takeOver() {
  const names = await caches.keys();
  await Promise.all(names.filter(name => name.startsWith(PREFIX) && name !== CACHE).map(name => caches.delete(name)));
  await self.clients.claim();
}

async function answer(request) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(request, { ignoreSearch: true });
  /* Every booklet has its own page. An address without a page, like the start of the app, is the home screen. */
  return saved || (request.mode === 'navigate' && await cache.match('index.html')) || fetch(request);
}

self.addEventListener('install', event => event.waitUntil(save()));
self.addEventListener('activate', event => event.waitUntil(takeOver()));
self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method === 'GET' && request.url.startsWith(self.registration.scope)) event.respondWith(answer(request));
});
