// CURDA Gym · service worker da versão web (gerada do mesmo código do app). Faz o site abrir sem internet.
// A versão e a lista de arquivos são preenchidas por scripts/build-web.mjs.
// Os dados (Supabase) não passam por aqui: o próprio app guarda no aparelho e sincroniza.
const C = 'curda-web-d89964db4d';
const FILES = ["./","./manifest.webmanifest","./_expo/static/js/web/[token]-beb0a31dfb9c3cd0b094a960a91fde35.js","./_expo/static/js/web/__common-93f64a51a8d9fa93ae7298574346b7c3.js","./_expo/static/js/web/__expo-metro-runtime-bb21d83bfcba176144b133f9db5631d8.js","./_expo/static/js/web/_layout-450c587474d0329780118b56d4fe6b68.js","./_expo/static/js/web/_layout-a1bc3730ae33573588f654160b2c8237.js","./_expo/static/js/web/convocatoria-fe54615c6e8996c525cd33ed6b8708d9.js","./_expo/static/js/web/dips-779f25f5554477bdc7210379e081f64c.js","./_expo/static/js/web/entreno-dee976b90a1b099bfe50c90c0511a436.js","./_expo/static/js/web/entry-a2f40812633b6bcd5d603b2c9eaedec6.js","./_expo/static/js/web/equipo-86c17d2ab375a6b7fdd2bbc3de6d4e39.js","./_expo/static/js/web/html2canvas-pro-aead0864923dd00c2037a5c31bab6378.js","./_expo/static/js/web/index-074835fbc354745d40b9ffe37d402546.js","./_expo/static/js/web/index-5c471f99e2f798767f09572676dd7068.js","./_expo/static/js/web/login-f8fc503e22caca3f60807b25367ed46e.js","./_expo/static/js/web/nutricion-306d072a946b1c16b97c1ea25b2f1bd3.js","./_expo/static/js/web/planificacion-f950226466563f38ad3b65385c029959.js","./_expo/static/js/web/plantel-d2ecfe9c8aca242a1e811355aa8592dc.js","./_expo/static/js/web/privacidad-4ba221a3b9f783997420c7ca51308bed.js","./_expo/static/js/web/profile-467a7d38e896b8a3e4e9e369213787c1.js","./_expo/static/js/web/timer-3c5b9a417900fabf675c3d266d4e07d0.js","./assets/assets/shield.e54cc79ec85bcdff7fdade4658c0a130.png","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","./assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","./assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","./assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","./assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","./assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","./assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","./assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png"];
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
