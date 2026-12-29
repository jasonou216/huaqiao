const NAME = 'pinyin-33a4866c35ab';
const FILES = ["./","app.js","app.webmanifest","credits.txt","icon-180.png","icon-192.png","icon-512.png","Ionicons.ttf"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((n) => n.startsWith('pinyin-') && n !== NAME).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then(async (c) => (await c.match(e.request, { ignoreSearch: true })) ?? (e.request.mode === 'navigate' ? await c.match('./') : null) ?? fetch(e.request)));
});
