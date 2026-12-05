// Copia o site (gerado por build_gh.py) para www/, que é o que vai dentro do app.
import { mkdirSync, copyFileSync, rmSync } from 'node:fs';
const files = ['index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'privacidade.html'];
rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of files) copyFileSync(f, `www/${f}`);
console.log('www/ pronto:', files.join(', '));
