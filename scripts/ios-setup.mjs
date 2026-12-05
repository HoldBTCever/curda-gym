// Textos que o iPhone mostra ao pedir câmera, fotos e Face ID (sem eles o app fecha ao usar esses recursos).
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
const f = 'ios/App/App/Info.plist';
if (!existsSync(f)) { console.log('sem pasta ios/ (rode npx cap add ios)'); process.exit(0); }
const keys = {
  NSCameraUsageDescription: 'Para tirar foto do plano nutricional, do informe e de lesões.',
  NSPhotoLibraryUsageDescription: 'Para escolher fotos do plano nutricional e do informe.',
  NSFaceIDUsageDescription: 'Para entrar no CURDA Gym com Face ID, sem digitar a senha.',
  NSMicrophoneUsageDescription: 'Para marcar lineout e chutes falando, sem pegar o celular.',
  NSSpeechRecognitionUsageDescription: 'Para entender “bien”, “mal” e “deshacer” e marcar o lineout e os chutes por voz.',
};
let s = readFileSync(f, 'utf8'), n = 0;
for (const [k, v] of Object.entries(keys)) if (!s.includes(`<key>${k}</key>`)) { s = s.replace(/<\/dict>\s*<\/plist>\s*$/, `\t<key>${k}</key>\n\t<string>${v}</string>\n</dict>\n</plist>\n`); n++; }
if (!s.includes('<key>UIBackgroundModes</key>')) { s = s.replace(/<\/dict>\s*<\/plist>\s*$/, `\t<key>UIBackgroundModes</key>\n\t<array>\n\t\t<string>audio</string>\n\t</array>\n</dict>\n</plist>\n`); n++; }
else if (!/<key>UIBackgroundModes<\/key>\s*<array>[\s\S]*?<string>audio<\/string>/.test(s)) { s = s.replace(/(<key>UIBackgroundModes<\/key>\s*<array>)/, '$1\n\t\t<string>audio</string>'); n++; }
writeFileSync(f, s);
console.log('Info.plist ok', n ? `(+${n})` : '');

// voz e bipes do cronômetro com a tela travada: sessão de áudio 'playback' (mistura com a música do usuário)
const ad = 'ios/App/App/AppDelegate.swift';
if (existsSync(ad)) {
  let a = readFileSync(ad, 'utf8');
  if (!a.includes('CURDA: audio')) {
    if (!a.includes('import AVFoundation')) a = a.replace('import UIKit', 'import UIKit\nimport AVFoundation');
    a = a.replace(/(didFinishLaunchingWithOptions[^{]*\{)/, `$1\n        // CURDA: audio do cronômetro continua com a tela travada\n        try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .default, options: [.mixWithOthers])\n        try? AVAudioSession.sharedInstance().setActive(true)`);
    writeFileSync(ad, a); console.log('AppDelegate ok (áudio)');
  }
}
