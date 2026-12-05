// Copia o site (gerado por build_gh.py) para www/, que é o que vai dentro do app.
// No app, a biblioteca do Supabase vai junto (não baixa da internet), para abrir mesmo sem sinal.
import { mkdirSync, copyFileSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
const files = ['manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'privacidade.html'];
rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of files) copyFileSync(f, `www/${f}`);
const CDN = /https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js@[\d.]+\/dist\/umd\/supabase\.min\.js/;
let html = readFileSync('index.html', 'utf8');
if (!CDN.test(html)) throw new Error('não achei o link do Supabase no index.html');
html = html.replace(CDN, 'supabase.min.js');
copyFileSync('node_modules/@supabase/supabase-js/dist/umd/supabase.js', 'www/supabase.min.js');
writeFileSync('www/index.html', html);
console.log('www/ pronto:', ['index.html', 'supabase.min.js', ...files].join(', '));
