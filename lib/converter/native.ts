import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';
import * as Print from 'expo-print';
import * as FileSystem from 'expo-file-system/legacy';
import { ConvertResult, ResizeConfig } from './types';

function baseName(name: string) {
  return name.replace(/\.[^/.]+$/, '');
}

async function fileToBase64(uri: string) {
  return FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
}

function wrapHtml(body: string) {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    @page { margin: 0; }
    body { margin: 0; padding: 0; display: flex; align-items: center; justify-content: center; height: 100vh; }
    img { width: 100%; height: 100vh; object-fit: contain; display: block; }
  </style>
</head>
<body>${body}</body>
</html>`;
}

export async function convertToWebP(fileUri: string, quality: number, resize?: ResizeConfig) {
  const actions = resize ? [{ resize: { width: resize.width, height: resize.height } }] : [];
  const result = await manipulateAsync(fileUri, actions as any, { format: SaveFormat.WEBP, compress: quality / 100 });
  const info = await FileSystem.getInfoAsync(result.uri);
  return { uri: result.uri, size: info.exists ? info.size : 0 };
}

export async function convertToPDF(
  files: { uri: string; name: string; resize?: ResizeConfig }[],
  mode: 'single' | 'merge'
): Promise<ConvertResult[]> {
  const results: ConvertResult[] = [];

  async function resolvedUri(uri: string, resize?: ResizeConfig) {
    if (!resize) return uri;
    const result = await manipulateAsync(uri, [{ resize: { width: resize.width, height: resize.height } } as any], { format: SaveFormat.JPEG, compress: 0.92 });
    return result.uri;
  }

  if (mode === 'merge') {
    let imgs = '';
    for (const f of files) {
      const src = await resolvedUri(f.uri, f.resize);
      const b64 = await fileToBase64(src);
      imgs += `<img src="data:image/jpeg;base64,${b64}" style="page-break-after:always;" />`;
    }
    const html = wrapHtml(imgs);
    const { uri } = await Print.printToFileAsync({ html, width: 595, height: 842 });
    const info = await FileSystem.getInfoAsync(uri);
    results.push({ name: 'gambar-gabungan.pdf', uri, size: info.exists ? info.size : 0, badge: 'PDF' });
  } else {
    for (const f of files) {
      const src = await resolvedUri(f.uri, f.resize);
      const b64 = await fileToBase64(src);
      const html = wrapHtml(`<img src="data:image/jpeg;base64,${b64}" />`);
      const { uri } = await Print.printToFileAsync({ html, width: 595, height: 842 });
      const info = await FileSystem.getInfoAsync(uri);
      results.push({ name: baseName(f.name) + '.pdf', uri, size: info.exists ? info.size : 0, badge: 'PDF' });
    }
  }
  return results;
}
