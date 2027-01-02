const NAME = 'trial-a8397be9c934';
const FILES = ["./","Ionicons.ttf","app.js","app.webmanifest","credits.txt","font-brush-han.woff2","font-kai-han.woff2","font-licence.txt","font-milk-500.woff2","font-milk-700.woff2","font-news.woff2","font-night.woff2","font-pen-han.woff2","font-plain.woff2","font-play-han.woff2","font-playful-hand.woff2","font-round.woff2","font-sign.woff2","icon-180.png","icon-192.png","icon-512.png","picture-arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","picture-back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","picture-back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","picture-clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","picture-close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","picture-error.d1ea1496f9057eb392d5bbf3732a61b7.png","picture-file.19eeb73b9593a38f8e9f418337fc7d10.png","picture-forward.d8b800c443b8972542883e0b9de2bdc6.png","picture-pkg.ab19f4cbc543357183a20571f68380a3.png","picture-search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","picture-sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","picture-unmatched.20e71bdf79e3a97bf55fd9e164041578.png"];
// The page itself saves these, in src/tester/scanner.ts. They're big, so typing doesn't wait for them.
const SCANNER = 'scanner-45d8cebf';
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((n) => (n.startsWith('trial-') && n !== NAME) || (n.startsWith('scanner-') && n !== SCANNER)).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (new URL(e.request.url).pathname.includes('/' + SCANNER + '/')) { e.respondWith(caches.open(SCANNER).then(async (c) => (await c.match(e.request)) ?? fetch(e.request))); return; }
  e.respondWith(caches.open(NAME).then(async (c) => (await c.match(e.request, { ignoreSearch: true })) ?? (e.request.mode === 'navigate' ? await c.match('./') : null) ?? fetch(e.request)));
});
