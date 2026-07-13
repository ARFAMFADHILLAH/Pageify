# Pageify

PDF & image tools — langsung di browser. Dibangun dengan Expo (React Native).

## Fitur

| Kategori | Tools |
|----------|-------|
| Convert to PDF | JPG to PDF, Image to WebP |
| Convert from PDF | PDF to JPG |
| Organize PDF | Merge PDF, Split PDF |
| Edit PDF | Rotate PDF, Watermark |

## Tech Stack

- [Expo](https://expo.dev) — framework
- [Expo Router](https://docs.expo.dev/router/introduction/) — file-based routing
- [NativeWind](https://www.nativewind.dev/) — styling (Tailwind CSS)
- [pdf-lib](https://pdf-lib.js.org/) — PDF manipulation
- [jsPDF](https://github.com/parallax/jsPDF) — PDF generation
- [Zustand](https://github.com/pmndrs/zustand) — state management

## Memulai

```bash
npm install
npx expo start
```

Scan QR code dengan Expo Go, atau tekan `w` untuk buka di browser.

## Scripts

```bash
npm start      # Expo dev server
npm run web    # Buka di browser
npm run ios    # Buka di iOS simulator
npm run android # Buka di Android emulator
```
