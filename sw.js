// CURDA Gym · service worker da versão web (gerada do mesmo código do app). Faz o site abrir sem internet.
// A versão e a lista de arquivos são preenchidas por scripts/build-web.mjs.
// Os dados (Supabase) não passam por aqui: o próprio app guarda no aparelho e sincroniza.
const C = 'curda-web-6bf11623ff';
const FILES = ["./","./manifest.webmanifest","./_expo/static/js/web/[token]-99d270fca88961ae47e83dc9d9136211.js","./_expo/static/js/web/__common-920a0d96663f400c3217adef5879c679.js","./_expo/static/js/web/__expo-metro-runtime-bb21d83bfcba176144b133f9db5631d8.js","./_expo/static/js/web/_layout-6de6c992646539e9f6895946a729e6d6.js","./_expo/static/js/web/_layout-8ca96e21dcbc83b4371e3b235ac85bf8.js","./_expo/static/js/web/convocatoria-421ad1e9db598c962a654c0f3229713f.js","./_expo/static/js/web/dips-662887d4a0e7f45d17d08610586beaf7.js","./_expo/static/js/web/entreno-388fcc476335e430e69d3b4b5aec077d.js","./_expo/static/js/web/entry-3a1028c3a52bb6a3cc326ea77bcff22e.js","./_expo/static/js/web/equipo-8051308d617d9e53611a9c96c406384d.js","./_expo/static/js/web/html2canvas-pro-2c2b290ea0a7dd6cb93f93facd05098f.js","./_expo/static/js/web/index-b10c1fad407a920e36234adbbfb12530.js","./_expo/static/js/web/index-dfb98c2ecfe9e07c6636e598bada9718.js","./_expo/static/js/web/login-2654cb7ee9a401599e4979280af10b39.js","./_expo/static/js/web/nutricion-658c27cf1dcfd988d6a665fe58fea3b0.js","./_expo/static/js/web/planificacion-b3bb0066ea5e2af28ca83758beb31901.js","./_expo/static/js/web/plantel-b968bef2e1015c041d9e7aeaf2c8a3d6.js","./_expo/static/js/web/privacidad-54517039deb3307d81a1210d631ec751.js","./_expo/static/js/web/profile-7136aaa9cd92b42f24098e1a11f3fb97.js","./_expo/static/js/web/timer-9856e9ebeb2935529739a5cb839e5e3d.js","./assets/assets/shield.e54cc79ec85bcdff7fdade4658c0a130.png","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","./assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","./assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","./assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","./assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","./assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","./assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","./assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png"];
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
