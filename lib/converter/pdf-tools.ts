import { Platform } from 'react-native';
import { PDFDocument, degrees, StandardFonts, rgb } from 'pdf-lib';

export interface PdfToolResult {
  uri: string;
  size: number;
  name: string;
}

async function readFileAsBytes(uri: string): Promise<Uint8Array> {
  if (Platform.OS === 'web') {
    const res = await fetch(uri);
    return new Uint8Array(await res.arrayBuffer());
  }
  const { readAsStringAsync, EncodingType } = await import('expo-file-system/legacy');
  const b64 = await readAsStringAsync(uri, { encoding: EncodingType.Base64 });
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function writeResult(data: Uint8Array, name: string, mime: string): Promise<PdfToolResult> {
  if (Platform.OS === 'web') {
    const blob = new Blob([data.buffer as ArrayBuffer], { type: mime });
    return { uri: URL.createObjectURL(blob), size: blob.size, name };
  }
  const { File, Paths } = await import('expo-file-system');
  const file = new File(Paths.cache, name);
  file.create({ overwrite: true });
  file.write(data);
  return { uri: file.uri, size: file.size, name };
}

export async function mergePDFs(files: { uri: string; name: string }[]): Promise<PdfToolResult> {
  const merged = await PDFDocument.create();
  for (const f of files) {
    const srcBytes = await readFileAsBytes(f.uri);
    const src = await PDFDocument.load(srcBytes);
    const indices = src.getPageIndices();
    const pages = await merged.copyPages(src, indices);
    for (const p of pages) merged.addPage(p);
  }
  return writeResult(await merged.save(), 'gabungan.pdf', 'application/pdf');
}

export async function splitPDF(uri: string, name: string): Promise<PdfToolResult[]> {
  const bytes = await readFileAsBytes(uri);
  const src = await PDFDocument.load(bytes);
  const results: PdfToolResult[] = [];
  for (let i = 0; i < src.getPageCount(); i++) {
    const doc = await PDFDocument.create();
    const [page] = await doc.copyPages(src, [i]);
    doc.addPage(page);
    const base = name.replace(/\.[^/.]+$/, '');
    const r = await writeResult(await doc.save(), `${base}_halaman-${i + 1}.pdf`, 'application/pdf');
    results.push(r);
  }
  return results;
}

export async function rotatePDF(uri: string, name: string, angle: 90 | 180 | 270): Promise<PdfToolResult> {
  const bytes = await readFileAsBytes(uri);
  const doc = await PDFDocument.load(bytes);
  const pages = doc.getPages();
  for (const p of pages) p.setRotation(degrees(angle));
  return writeResult(await doc.save(), name.replace(/\.[^/.]+$/, '') + '_diputar.pdf', 'application/pdf');
}

export async function addWatermark(uri: string, name: string, text: string): Promise<PdfToolResult> {
  const bytes = await readFileAsBytes(uri);
  const doc = await PDFDocument.load(bytes);
  const helvetica = await doc.embedFont(StandardFonts.Helvetica);
  const pages = doc.getPages();
  for (const p of pages) {
    const { width, height } = p.getSize();
    p.drawText(text, {
      x: width / 2 - text.length * 6,
      y: height / 2,
      size: 36,
      font: helvetica,
      color: rgb(0.8, 0.8, 0.8),
      opacity: 0.4,
      rotate: degrees(-45),
    });
  }
  return writeResult(await doc.save(), name.replace(/\.[^/.]+$/, '') + '_watermark.pdf', 'application/pdf');
}
