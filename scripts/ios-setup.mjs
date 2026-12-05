// Textos que o iPhone mostra ao pedir câmera, fotos e Face ID (sem eles o app fecha ao usar esses recursos).
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
const f = 'ios/App/App/Info.plist';
if (!existsSync(f)) { console.log('sem pasta ios/ (rode npx cap add ios)'); process.exit(0); }
const keys = {
  NSCameraUsageDescription: 'Para tirar foto do plano nutricional, do informe e de lesões.',
  NSPhotoLibraryUsageDescription: 'Para escolher fotos do plano nutricional e do informe.',
  NSFaceIDUsageDescription: 'Para entrar no CURDA Gym com Face ID, sem digitar a senha.',
};
let s = readFileSync(f, 'utf8'), n = 0;
for (const [k, v] of Object.entries(keys)) if (!s.includes(`<key>${k}</key>`)) { s = s.replace(/<\/dict>\s*<\/plist>\s*$/, `\t<key>${k}</key>\n\t<string>${v}</string>\n</dict>\n</plist>\n`); n++; }
writeFileSync(f, s);
console.log('Info.plist ok', n ? `(+${n})` : '');
