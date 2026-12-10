// CURDA Gym · service worker do site (GitHub Pages). Faz o site abrir sem internet.
// O app das lojas (Capacitor) já leva os arquivos dentro e não usa isto.
// Página e arquivos do site: tenta a rede primeiro (sempre a versão nova) e cai na cópia guardada se não houver sinal.
// Bibliotecas e fontes de fora (Supabase, Google Fonts): usa a cópia guardada e atualiza por trás.
// Dados do Supabase não passam por aqui: o próprio app guarda no aparelho.
const C = 'curda-v1';
const CORE = ['./', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const put = (req, res) => { if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); caches.open(C).then(c => c.put(req, cp)); } return res; };
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (/supabase\.co$/.test(u.hostname)) return;
  if (u.origin === location.origin) {
    if (req.mode !== 'navigate' && !/\.(html|webmanifest|png|js|css)$/.test(u.pathname)) return;
    const home = req.mode === 'navigate' && /\/(index\.html)?$/.test(u.pathname), key = home ? './' : req;
    e.respondWith(Promise.race([
      fetch(req).then(r => put(key, r)),
      new Promise((_, rej) => setTimeout(rej, 4000)),
    ]).catch(() => caches.match(key, { ignoreSearch: true }).then(r => r || fetch(req))));
    return;
  }
  if (/cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com/.test(u.hostname)) {
    e.respondWith(caches.match(req).then(hit => { const net = fetch(req).then(r => put(req, r)).catch(() => hit); return hit || net; }));
  }
});
