// CURDA Gym · service worker da versão web (gerada do mesmo código do app). Faz o site abrir sem internet.
// A versão e a lista de arquivos são preenchidas por scripts/build-web.mjs.
// Os dados (Supabase) não passam por aqui: o próprio app guarda no aparelho e sincroniza.
const C = 'curda-web-b5b1cc9ab3';
const FILES = ["./","./manifest.webmanifest","./_expo/static/js/web/[token]-b6a035225dbd4fe631732277b2f1321b.js","./_expo/static/js/web/__common-03bd006a98b2557b2efed48e4e491d8c.js","./_expo/static/js/web/__expo-metro-runtime-bb21d83bfcba176144b133f9db5631d8.js","./_expo/static/js/web/_layout-22d875afd7b04f2058c7b7b9874ba777.js","./_expo/static/js/web/_layout-3d2224abc6c0f55fe6977805b4930f2a.js","./_expo/static/js/web/convocatoria-91ea099d90ac77bed9ea4c7cd7d9111c.js","./_expo/static/js/web/dips-ba261aa00e638118cd01a0876392b224.js","./_expo/static/js/web/entreno-7d4fb58bb5a1ab02e55ad305532fee11.js","./_expo/static/js/web/entry-0fb19b4a59626e4b5c6c048fb545537b.js","./_expo/static/js/web/equipo-b1e8344dacf09e67cd0d519c93de4280.js","./_expo/static/js/web/feedback-75bd5fed6c4018332a09efda3e7bdebb.js","./_expo/static/js/web/html2canvas-pro-6c0bcefb6e1d37586bd508a033684bd6.js","./_expo/static/js/web/index-0426dc88a1a62ff5ed18a5d517910747.js","./_expo/static/js/web/index-9955996e09d49b47d7cac6148f272c0d.js","./_expo/static/js/web/login-f0b123cd761b108a475e32692c83af40.js","./_expo/static/js/web/nutricion-7a37d11d6c0b4e52316c9afdba73ebfc.js","./_expo/static/js/web/planificacion-c92feb83e7190afdad8f9ed9afd126ae.js","./_expo/static/js/web/plantel-f2c48098e6ebe8da86bb7b16b37ef04b.js","./_expo/static/js/web/privacidad-508987ede94a9ae2bfb866662f4fc699.js","./_expo/static/js/web/profile-e84cd21ced138fdf8a00fcb4e540e95f.js","./_expo/static/js/web/timer-1e883aed478ef98f6fe4a94bea25e943.js","./assets/assets/shield.e54cc79ec85bcdff7fdade4658c0a130.png","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","./assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","./assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","./assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","./assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","./assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","./assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","./assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png"];
const ROOT = new URL('./', self.location).href;

self.addEventListener('install', (e) => {
  e.waitUntil(
    (async () => {
      const c = await caches.open(C);
      await c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })));
      // troca na hora só quando vem da web antiga; nas próximas versões espera as abas fecharem,
      // para quem está no meio do treino não ficar sem os arquivos da versão aberta
      if (await caches.has('curda-v1')) await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys()) if (k !== C && k.startsWith('curda-')) await caches.delete(k);
      await self.clients.claim();
    })(),
  );
});

const page = async () => {
  const c = await caches.open(C);
  try {
    // rede primeiro (sempre a versão nova); sem sinal ou muito lenta, a guardada
    const r = await Promise.race([fetch(ROOT), new Promise((_, no) => setTimeout(() => no(new Error('lento')), 4000))]);
    if (r.ok) await c.put(ROOT, r.clone());
    return r;
  } catch {
    return (await c.match(ROOT)) ?? fetch(ROOT);
  }
};

const file = async (req) => {
  const hit = await caches.match(req);
  if (hit) return hit;
  const r = await fetch(req);
  if (r.status === 200) await (await caches.open(C)).put(req, r.clone());
  return r;
};

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(ROOT)) return;
  const path = req.url.slice(ROOT.length).split(/[?#]/)[0];
  if (req.mode === 'navigate') {
    if (!/\.\w+$/.test(path) || path === 'index.html') e.respondWith(page());
    return;
  }
  // nomes com hash: nunca mudam. Vídeo pede pedaços (Range): deixa com o navegador
  if (/^(_expo|assets)\//.test(path) && !/\.mp4$/.test(path)) e.respondWith(file(req));
});
