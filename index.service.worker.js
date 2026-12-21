const cachePrefix = '100-tower:' + self.registration.scope + ':';
const cacheName = cachePrefix + '737268d411a8dcb66379';
const files = ["index.html", "index.js", "index.wasm", "index.pck", "index.png", "index.audio.worklet.js", "index.audio.position.worklet.js", "index.manifest.json", "licenses/Godot-and-components.txt", "licenses/NotoSansThai-LICENSE.txt", "index.144x144.png", "index.180x180.png", "index.512x512.png"];
const assets = new Set(files.map(file => new URL(file, self.registration.scope).href));
const entry = new URL('index.html', self.registration.scope).href;

self.addEventListener('install', event => {
	event.waitUntil((async () => {
		const cache = await caches.open(cacheName);
		await cache.addAll(files.map(file => new Request(new URL(file, self.registration.scope), { cache: 'reload' })));
		await self.skipWaiting();
	})());
});

self.addEventListener('activate', event => {
	event.waitUntil((async () => {
		for (const key of await caches.keys()) {
			if (key.startsWith(cachePrefix) && key !== cacheName) await caches.delete(key);
		}
		await self.clients.claim();
	})());
});

self.addEventListener('fetch', event => {
	if (event.request.method !== 'GET') return;
	const url = new URL(event.request.url);
	url.search = '';
	const root = url.href === self.registration.scope;
	const key = root && event.request.mode === 'navigate' ? entry : url.href;
	if (!assets.has(key)) return;
	event.respondWith((async () => {
		const cache = await caches.open(cacheName);
		return (await cache.match(key)) || fetch(event.request);
	})());
});
