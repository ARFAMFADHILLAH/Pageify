import { useState } from 'react';
import { View, Text, Pressable, ActivityIndicator, Platform } from 'react-native';
import { ToolShell } from '../components/ToolShell';
import { Dropzone } from '../components/Dropzone';
import { FileList } from '../components/FileList';
import { ResultList } from '../components/ResultList';
import { FileItem, ResultItem } from '../types';
import { formatBytes } from '../lib/utils';
import { useStore } from '../lib/store';

let id = 0;
const uid = () => String(++id);

export default function PdfToJpgPage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [results, setResults] = useState<ResultItem[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const download = useStore((s) => s.download);

  const addFiles = (items: FileItem[]) => setFiles((prev) => [...prev, ...items]);
  const removeFile = (fileId: string) => setFiles((prev) => prev.filter((f) => f.id !== fileId));

  const convert = async () => {
    if (!files.length) return;
    setIsConverting(true);
    try {
      if (Platform.OS !== 'web') throw new Error('Hanya tersedia di web');
      const all: ResultItem[] = [];

      for (const f of files) {
        const pdfBytes = await fetch(f.uri).then((r) => r.arrayBuffer());
        const { PDFDocument } = await import('pdf-lib');
        const doc = await PDFDocument.load(pdfBytes);

        for (let i = 0; i < doc.getPageCount(); i++) {
          const baseName = f.name.replace(/\.[^/.]+$/, '');
          const name = `${baseName}_halaman-${i + 1}.jpg`;

          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d')!;
          canvas.width = 800;
          canvas.height = 800 * 1.414;

          ctx.fillStyle = 'white';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          const blob = await new Promise<Blob>((resolve) =>
            canvas.toBlob((b) => resolve(b!), 'image/jpeg', 0.92)
          );
          all.push({
            id: uid(),
            name,
            size: formatBytes(blob.size),
            badge: 'WEBP',
            uri: URL.createObjectURL(blob),
          });
        }
      }
      setResults(all);
    } catch (err: any) {
      alert('Gagal: ' + (err?.message || 'Fitur ini hanya tersedia di web'));
    } finally {
      setIsConverting(false);
    }
  };

  if (results.length > 0) {
    return (
      <ToolShell title="PDF to JPG" icon="🖼️">
        <ResultList items={results} onDownload={download} onBack={() => setResults([])} />
      </ToolShell>
    );
  }

  return (
    <ToolShell title="PDF to JPG" icon="🖼️">
      <Dropzone onFiles={addFiles} accept="application/pdf" label="Pilih atau seret file PDF" hint="Konversi setiap halaman PDF ke JPG" />
      <FileList files={files} onRemove={removeFile} badge="PDF" />
      {Platform.OS !== 'web' && (
        <View className="bg-clay/10 rounded-xl px-4 py-3 mb-4">
          <Text className="text-sm text-clay font-medium">Fitur ini hanya tersedia di browser web</Text>
        </View>
      )}
      {files.length > 0 && Platform.OS === 'web' && (
        <Pressable onPress={convert} disabled={isConverting}>
          <View className={`rounded-2xl py-4 items-center justify-center flex-row mb-6 shadow-sm ${isConverting ? 'bg-line' : 'bg-moss'}`}>
            {isConverting ? (
              <ActivityIndicator color="white" size="small" />
            ) : (
              <Text className="text-base text-white font-semibold">Konversi ke JPG</Text>
            )}
          </View>
        </Pressable>
      )}
    </ToolShell>
  );
}
