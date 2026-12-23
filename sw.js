/* SCC·EGS 지침 웹앱 — 판 2026-12-22 10:46:37 (목차를 만들 때마다 다시 쓰임) */
const VER = '2026-12-22 10:46:37';
const CACHE = 'sccegs-' + VER;
const FILES = ["./", "A1.html", "A2.html", "A3.html", "A4.html", "A5.html", "A6.html", "A7.html", "A8.html", "B1.html", "B10.html", "B11.html", "B12.html", "B13.html", "B14.html", "B15.html", "B15b.html", "B16.html", "B17.html", "B18.html", "B19.html", "B2.html", "B20.html", "B20b.html", "B21.html", "B22.html", "B23.html", "B24.html", "B25.html", "B26.html", "B26b.html", "B27.html", "B28.html", "B29.html", "B3.html", "B30.html", "B31.html", "B32.html", "B33.html", "B34.html", "B35.html", "B36.html", "B4.html", "B5.html", "B5b.html", "B6.html", "B6b.html", "B7.html", "B8.html", "B9.html", "C1.html", "C10.html", "C11.html", "C11b.html", "C12.html", "C13.html", "C14.html", "C15.html", "C16.html", "C17.html", "C18.html", "C19.html", "C2.html", "C20.html", "C21.html", "C22.html", "C23.html", "C24.html", "C25.html", "C26.html", "C27.html", "C28.html", "C29.html", "C3.html", "C30.html", "C31.html", "C32.html", "C33.html", "C34.html", "C35.html", "C36.html", "C37.html", "C38.html", "C39.html", "C4.html", "C5.html", "C6.html", "C7.html", "C8.html", "C9.html", "D1.html", "D10.html", "D2.html", "D3.html", "D4.html", "D5.html", "D6.html", "D7.html", "D8.html", "D9.html", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(new Request(f, {cache: 'reload'})).catch(() => null)))));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sccegs-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const html = r.mode === 'navigate' || (r.headers.get('accept') || '').includes('text/html');
  if (html) {
    e.respondWith(new Promise(res => {
      let done = false;
      const fromCache = () => caches.match(r, {ignoreSearch: true}).then(m => m || caches.match('./'));
      const t = setTimeout(() => fromCache().then(m => { if (m && !done) { done = true; res(m); } }), 3000);
      fetch(r).then(n => {
        if (n.ok) { const cp = n.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
        if (!done) { done = true; clearTimeout(t); res(n); }
      }).catch(() => fromCache().then(m => { if (!done) { done = true; clearTimeout(t); res(m || new Response('오프라인 — 아직 저장되지 않은 쪽입니다.', {headers: {'Content-Type': 'text/plain; charset=utf-8'}})); } }));
    }));
  } else {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(n => { if (n.ok) { const cp = n.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return n; })));
  }
});
