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

## Struktur Proyek

```
app/                    # Screens (Expo Router file-based routing)
├── _layout.tsx         # Root layout dengan Stack navigator
├── index.tsx           # Dashboard dengan kategori tools
├── jpg-to-pdf.tsx      # Convert gambar → PDF (single/merge)
├── image-to-webp.tsx   # Convert gambar → WebP
├── pdf-to-jpg.tsx      # Convert PDF → JPG
├── merge-pdf.tsx       # Gabung multiple PDF
├── split-pdf.tsx       # Pisah PDF per halaman
├── rotate-pdf.tsx      # Rotasi halaman PDF
├── watermark.tsx       # Tambah watermark teks
└── protect-pdf.tsx     # Placeholder proteksi PDF

components/             # Shared UI components
├── ToolShell.tsx       # Layout wrapper tool
├── Dropzone.tsx        # File picker (drag/drop + native)
├── FileList.tsx        # Daftar file terpilih
├── ResultList.tsx      # Hasil konversi + download
├── CategorySection.tsx # Kategori di dashboard
└── ToolCard.tsx        # Card individual tool

lib/
├── converter/
│   ├── pdf-tools.ts    # pdf-lib ops: merge, split, rotate, watermark
│   ├── native.ts       # expo-image-manipulator + expo-print
│   ├── web.ts          # Web-specific converters
│   └── index.ts        # Exports
├── store.ts            # Zustand store (files, results, download)
├── utils.ts            # formatBytes, formatFileSize
└── global.css.d.ts     # NativeWind types

types/index.ts          # TypeScript interfaces
constants/theme.ts      # Theme constants
```

## Arsitektur

### Pattern Tool Screen
Setiap tool screen mengikuti pattern konsisten:
1. State lokal: `files`, `results`, `isConverting`
2. `Dropzone` untuk input file (drag/drop web + native picker)
3. `FileList` untuk preview + remove
4. Tombol convert → panggil fungsi di `lib/converter/`
5. Tampilkan `ResultList` dengan download

### State Management
- **Zustand** (`lib/store.ts`) untuk shared state: files, results, download
- **Local state** per screen untuk UI-specific state (mode, text input, dll)

### Cross-platform File Handling
- **Web**: `URL.createObjectURL`, `<a>` download, drag/drop events
- **Native**: `expo-file-system`, `expo-sharing`, `expo-image-picker`

### PDF Processing
- **pdf-lib**: merge, split, rotate, watermark (native + web)
- **expo-print**: HTML → PDF untuk image-to-PDF conversion
- **expo-image-manipulator**: resize, convert to WebP/JPEG

## Development

### Lint & Typecheck
```bash
npx tsc --noEmit
```

### NativeWind
Tailwind classes di-compile via NativeWind. Config di `tailwind.config.js`.

### Adding New Tools
1. Buat screen di `app/nama-tool.tsx`
2. Tambah converter di `lib/converter/` jika perlu
3. Daftarkan di `app/index.tsx` CATEGORIES
4. Ikuti pattern existing tools

## Build

```bash
# Web
npx expo export --platform web

# Android
npx expo build:android

# iOS
npx expo build:ios
```

## Lisensi

@2026 Pageify Develop by Faa Voldigoad & Ihfadzh D'Naka