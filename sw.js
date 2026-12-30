const CACHE_NAME = 'ahsan-it-v11';

const CORE_ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './css/style.css',
    './js/script.js',
    './js/pwa.js',
    './contacts/ahsanit.vcf',
    './images/favicon.webp',
    './images/app.png',
    './images/app-192.webp',
    './images/app-512.webp',
    './images/app-maskable-512.webp',
    './images/screenshot-mobile.webp',
    './images/qr-location.webp',
    './images/qr-whatsapp.webp',
    './images/qr-bkash.webp',
    './CVMaker/index.html',
    './InternetSpeed/index.html',
    './InternetSpeed/ism.png',
    './QRMaker/index.html',
    './Studio/index.html',
    './Studio/style.css'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(async (cache) => {
            for (const url of CORE_ASSETS) {
                try {
                    const res = await fetch(url, { cache: 'no-cache' });
                    if (res.ok) await cache.put(url, res);
                } catch (_) { }
            }
        })
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        (async () => {
            const keys = await caches.keys();
            await Promise.all(
                keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
            );
            if (self.registration.navigationPreload) {
                try { await self.registration.navigationPreload.enable(); } catch (_) { }
            }
            await self.clients.claim();
        })()
    );
});

self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

function isCacheable(res) {
    return res && res.ok && res.status === 200 && res.type === 'basic';
}

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;

    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;

    if (req.mode === 'navigate') {
        event.respondWith(
            (async () => {
                try {
                    const preload = await event.preloadResponse;
                    if (preload && isCacheable(preload)) {
                        const cache = await caches.open(CACHE_NAME);
                        cache.put(req, preload.clone());
                        return preload;
                    }
                    const netRes = await fetch(req);
                    if (isCacheable(netRes)) {
                        const cache = await caches.open(CACHE_NAME);
                        cache.put(req, netRes.clone());
                    }
                    return netRes;
                } catch (_) {
                    return (
                        (await caches.match(req, { ignoreSearch: true })) ||
                        (await caches.match('./index.html')) ||
                        new Response('Offline — Ahsan IT', {
                            status: 503,
                            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
                        })
                    );
                }
            })()
        );
        return;
    }

    const isCodeOrData =
        ['document', 'script', 'style', 'manifest'].includes(req.destination) ||
        url.pathname.endsWith('.json') ||
        url.pathname.endsWith('.vcf');

    if (isCodeOrData) {
        event.respondWith(
            (async () => {
                try {
                    const netRes = await fetch(req);
                    if (isCacheable(netRes)) {
                        const cache = await caches.open(CACHE_NAME);
                        cache.put(req, netRes.clone());
                    }
                    return netRes;
                } catch (_) {
                    return (
                        (await caches.match(req)) ||
                        (await caches.match(req, { ignoreSearch: true }))
                    );
                }
            })()
        );
        return;
    }

    event.respondWith(
        (async () => {
            const cached =
                (await caches.match(req)) ||
                (await caches.match(req, { ignoreSearch: true }));

            const net = fetch(req)
                .then(async (res) => {
                    if (isCacheable(res)) {
                        const cache = await caches.open(CACHE_NAME);
                        cache.put(req, res.clone());
                    }
                    return res;
                })
                .catch(() => cached);

            return cached || net;
        })()
    );
});