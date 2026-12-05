# CURDA Gym

O app roda de dois jeitos, com o mesmo código:

- **Site**: https://holdbtcever.github.io/curda-gym/ (GitHub Pages, publica sozinho quando algo entra na `main`).
- **App de loja** (iPhone e Android): o mesmo `index.html` embalado com [Capacitor](https://capacitorjs.com). Dados e login continuam no Supabase.

O `index.html` é gerado pelo `build_gh.py` (fontes em `curda/app`). Não edite o `index.html` direto.

## Testar no seu iPhone (Mac)

Precisa de: Node 24 ou mais novo, Xcode, e um Apple ID (o grátis serve para instalar no seu próprio iPhone; a conta paga de US$ 99/ano só é necessária para a App Store).

**Uma vez só:**

```bash
git clone https://github.com/HoldBTCever/curda-gym.git
cd curda-gym
npm install
npm run build
npx cap add ios
npx cap add android   # opcional, só se for testar Android (precisa do Android Studio)
npm run icons         # gera ícone e tela de abertura a partir de assets/
```

**Para abrir no Xcode (sempre que o site mudar):**

```bash
git pull
npm install
npm run ios
```

`npm run ios` também coloca no `Info.plist` os textos que o iPhone exige para câmera, fotos e Face ID (`scripts/ios-setup.mjs`).

No Xcode:

1. Clique em **App** (ícone azul, à esquerda) > aba **Signing & Capabilities**.
2. Em **Team**, escolha seu Apple ID (se não aparecer: *Add an Account…*).
3. Ligue o iPhone no cabo, escolha ele lá em cima e aperte **▶︎ Play**.
4. Na primeira vez, no iPhone: **Ajustes > Geral > VPN e Gerenciamento de Dispositivo** > confie no seu Apple ID. No iOS 16+ também ligue **Ajustes > Privacidade e Segurança > Modo de Desenvolvedor**.

Com Apple ID grátis o app instalado vale por 7 dias; depois é só dar Play de novo.

## Recursos que só o app tem

- **Cronômetro:** tela sempre acesa, vibração de verdade e aviso no celular a cada troca de fase e no fim do descanso, mesmo com o app fechado.
- **Lembretes** (Perfil): bem-estar de manhã, nota de esforço à noite e pós-jogo nos dias em que você está convocado.
- **Abre sem internet:** a biblioteca do login vai dentro do app; o que for salvo sem sinal é enviado quando a internet volta.
- **Fotos e PDFs:** abrem dentro do app; a câmera aparece ao anexar arquivos.
- **Face ID:** oferecido depois de entrar com a senha; dá para desligar no Perfil.

Plugins: `@capacitor/app`, `browser`, `haptics`, `local-notifications`, `@capacitor-community/keep-awake`, `@capgo/capacitor-native-biometric`.

## Login dentro do app

O login é por e-mail e senha, funciona igual no app. Dois links saem por e-mail ou mensagem e **sempre abrem o site** (não o app):

- *Esqueci a senha*: a pessoa troca a senha no site e depois entra no app normalmente.
- *Convite da comissão*: quem recebe abre o link no navegador, cria a conta lá, e depois usa o app com o mesmo e-mail.

## Antes de mandar para as lojas

- **Apagar conta pelo app** (Perfil > Eliminar mi cuenta): rode uma vez o `apagar_conta.sql` no Supabase (SQL Editor > New query > Run). Sem isso o botão mostra erro.
- **Política de privacidade**: https://holdbtcever.github.io/curda-gym/privacidade.html (link no login e no Perfil). Use esse endereço nas duas lojas.
- Contas: Apple Developer (US$ 99/ano) e Google Play Console (US$ 25 uma vez).
- Os arquivos PDF/fotos do plano nutricional abrem com `window.open`; vale testar no iPhone se abrem bem.

## Arquivos

| Arquivo | Para quê |
|---|---|
| `package.json` | Capacitor e os comandos `npm run ...` |
| `capacitor.config.json` | Nome (CURDA Gym), id `com.curda.gym`, pasta `www` |
| `scripts/copy-www.mjs` | Copia o site para `www/`, que vai dentro do app |
| `assets/` | Ícone (1024×1024) e tela de abertura usados pelo `npm run icons` |
