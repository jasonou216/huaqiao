const NAME = 'pinyin-e20e12ac51bb';
const FILES = ["./","app.js","app.webmanifest","credits.txt","icon-180.png","icon-192.png","icon-512.png","Ionicons.ttf"];
// The page itself saves these, in src/tester/scanner.ts. They're big, so typing doesn't wait for them.
const SCANNER = 'scanner-45d8cebf';
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((n) => (n.startsWith('pinyin-') && n !== NAME) || (n.startsWith('scanner-') && n !== SCANNER)).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (new URL(e.request.url).pathname.includes('/' + SCANNER + '/')) { e.respondWith(caches.open(SCANNER).then(async (c) => (await c.match(e.request)) ?? fetch(e.request))); return; }
  e.respondWith(caches.open(NAME).then(async (c) => (await c.match(e.request, { ignoreSearch: true })) ?? (e.request.mode === 'navigate' ? await c.match('./') : null) ?? fetch(e.request)));
});
