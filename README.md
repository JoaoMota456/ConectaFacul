# ConectaFacul — Rede Social Simples (Ionic + React + Capacitor + Kotlin)

Aplicativo móvel desenvolvido com **Ionic (React + TypeScript)** e **Capacitor** para Android, com integração nativa em **Kotlin**.

## Funcionalidades
- **Login simples:** entrada com nome, usuário e curso (persistido em `localStorage`).
- **Feed:** lista de publicações com curtidas, comentários e compartilhamento nativo.
- **Nova Publicação:** criação de posts de até 280 caracteres.
- **Perfil:** visualização do usuário logado, métricas básicas, informações do dispositivo via Kotlin e lista dos próprios posts.

## Onde está o Kotlin no projeto?
- `android/app/src/main/java/com/faculdade/redesocial/MainActivity.kt` — Activity principal em Kotlin que registra o plugin customizado.
- `android/app/src/main/java/com/faculdade/redesocial/SocialNativePlugin.kt` — Plugin nativo do Capacitor em Kotlin (`sharePost`, `showNativeToast`, `getDeviceSummary`).
- `src/services/nativeBridge.ts` — Ponte TypeScript que chama os métodos Kotlin quando rodando no Android (e usa fallback web no navegador).

## Como executar

### 1. Testar no navegador
```bash
npm install
npm run dev
```

### 2. Gerar build e sincronizar com o Android
```bash
npm run build
npx cap sync android
```

### 3. Abrir no Android Studio e gerar APK / rodar no emulador
```bash
npx cap open android
```
No Android Studio, aguarde o Gradle sincronizar e clique em **Run** (ou **Build > Build Bundle(s) / APK(s) > Build APK(s)**).
