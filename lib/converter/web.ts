import { jsPDF } from 'jspdf';
import { ConvertResult, ResizeConfig } from './types';

const A4_W = 210;
const A4_H = 297;
const DPI = 96;

function pxToMm(px: number) { return px * 25.4 / DPI; }

function baseName(name: string) { return name.replace(/\.[^/.]+$/, ''); }

function loadImage(uri: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = uri;
  });
}

function canvasToJpegDataUrl(img: HTMLImageElement, w: number, h: number): string {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  c.getContext('2d')!.drawImage(img, 0, 0, w, h);
  return c.toDataURL('image/jpeg', 0.92);
}

function fitToPage(wPx: number, hPx: number) {
  const wMm = pxToMm(wPx);
  const hMm = pxToMm(hPx);
  const scale = Math.min(A4_W / wMm, A4_H / hMm);
  return { w: wMm * scale, h: hMm * scale };
}

export async function convertToWebP(fileUri: string, quality: number, resize?: ResizeConfig) {
  const img = await loadImage(fileUri);
  const w = resize ? resize.width : img.naturalWidth;
  const h = resize ? resize.height : img.naturalHeight;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  c.getContext('2d')!.drawImage(img, 0, 0, w, h);
  const blob = await new Promise<Blob | null>((res) => c.toBlob(res, 'image/webp', quality / 100));
  if (!blob) throw new Error('Gagal mengkonversi ke WebP');
  return { uri: URL.createObjectURL(blob), size: blob.size };
}

export async function convertToPDF(
  files: { uri: string; name: string; resize?: ResizeConfig }[],
  mode: 'single' | 'merge'
): Promise<ConvertResult[]> {
  const results: ConvertResult[] = [];

  async function pageFromImage(img: HTMLImageElement, resize?: ResizeConfig) {
    const iw = resize ? resize.width : img.naturalWidth;
    const ih = resize ? resize.height : img.naturalHeight;
    const { w, h } = fitToPage(iw, ih);
    const portrait = ih >= iw;

    const doc = new jsPDF({ orientation: portrait ? 'p' : 'l', unit: 'mm', format: 'a4' });
    const dataUrl = canvasToJpegDataUrl(img, iw, ih);
    doc.addImage(dataUrl, 'JPEG', (A4_W - w) / 2, (A4_H - h) / 2, w, h);
    return doc.output('blob');
  }

  if (mode === 'merge') {
    let doc: jsPDF | null = null;
    for (let i = 0; i < files.length; i++) {
      const img = await loadImage(files[i].uri);
      const resize = files[i].resize;
      const iw = resize ? resize.width : img.naturalWidth;
      const ih = resize ? resize.height : img.naturalHeight;
      const { w, h } = fitToPage(iw, ih);
      const portrait = ih >= iw;

      if (!doc) {
        doc = new jsPDF({ orientation: portrait ? 'p' : 'l', unit: 'mm', format: 'a4' });
      } else {
        doc.addPage([A4_W, A4_H], portrait ? 'p' : 'l');
      }
      const dataUrl = canvasToJpegDataUrl(img, iw, ih);
      doc.addImage(dataUrl, 'JPEG', (A4_W - w) / 2, (A4_H - h) / 2, w, h);
    }
    if (doc) {
      const blob = doc.output('blob');
      results.push({ name: 'gambar-gabungan.pdf', uri: URL.createObjectURL(blob), size: blob.size, badge: 'PDF' });
    }
  } else {
    for (const f of files) {
      const img = await loadImage(f.uri);
      const blob = await pageFromImage(img, f.resize);
      results.push({ name: baseName(f.name) + '.pdf', uri: URL.createObjectURL(blob), size: blob.size, badge: 'PDF' });
    }
  }
  return results;
}
