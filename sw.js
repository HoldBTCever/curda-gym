// CURDA Gym · service worker da versão web (gerada do mesmo código do app). Faz o site abrir sem internet.
// A versão e a lista de arquivos são preenchidas por scripts/build-web.mjs.
// Os dados (Supabase) não passam por aqui: o próprio app guarda no aparelho e sincroniza.
const C = 'curda-web-b14c7c111e';
const FILES = ["./","./manifest.webmanifest","./_expo/static/js/web/[token]-9e40618c5a2a05c5514fa6f3f4088704.js","./_expo/static/js/web/__common-985a4d9fd4a752cac7acab1c57a58ca8.js","./_expo/static/js/web/__expo-metro-runtime-bb21d83bfcba176144b133f9db5631d8.js","./_expo/static/js/web/_layout-9b66fe3d8b4b0c12c5bc812f2cb607eb.js","./_expo/static/js/web/_layout-eb485206cf86ad07cd388c15d40fa621.js","./_expo/static/js/web/convocatoria-eaee408bc43ae1e2bf8bd32c48e3f030.js","./_expo/static/js/web/dips-20f2c21b8b03e543a69af48c0b28adf8.js","./_expo/static/js/web/entreno-45970169316d2340e19224bded566b42.js","./_expo/static/js/web/entry-a1f0d82068f201e68e12330aad50e9eb.js","./_expo/static/js/web/equipo-e7db2caab50ecc822205494098cab545.js","./_expo/static/js/web/html2canvas-pro-224daa5d21442c57fdcfa3a8b20265df.js","./_expo/static/js/web/index-b10c1fad407a920e36234adbbfb12530.js","./_expo/static/js/web/index-d7def0d8982f07569a505aeb981d4966.js","./_expo/static/js/web/login-604b5bb50a11820caabfe0d17d603b71.js","./_expo/static/js/web/nutricion-2aaa882dfd986ea71a1f6977237d15cc.js","./_expo/static/js/web/planificacion-946d176b88121858aeb5ff60f588c9ab.js","./_expo/static/js/web/plantel-8f8340263d49fccefd7a7cb7e6713cca.js","./_expo/static/js/web/privacidad-6bff8a4a012e930ac1e6ab5dc2e16967.js","./_expo/static/js/web/profile-2bf104091497b59cf7cbddae7613001e.js","./_expo/static/js/web/timer-35db2389c9030cd079bf12467c01898e.js","./assets/assets/shield.e54cc79ec85bcdff7fdade4658c0a130.png","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","./assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","./assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","./assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","./assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","./assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","./assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","./assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png"];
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
