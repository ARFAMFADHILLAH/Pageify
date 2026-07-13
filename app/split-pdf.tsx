import { useState } from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import { ToolShell } from '../components/ToolShell';
import { Dropzone } from '../components/Dropzone';
import { FileList } from '../components/FileList';
import { ResultList } from '../components/ResultList';
import { FileItem, ResultItem } from '../types';
import { splitPDF } from '../lib/converter/pdf-tools';
import { formatBytes } from '../lib/utils';
import { useStore } from '../lib/store';

let id = 0;
const uid = () => String(++id);

export default function SplitPage() {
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
      const all: ResultItem[] = [];
      for (const f of files) {
        const pages = await splitPDF(f.uri, f.name);
        for (const p of pages) {
          all.push({ id: uid(), name: p.name, size: formatBytes(p.size), badge: 'PDF', uri: p.uri });
        }
      }
      setResults(all);
    } catch (err: any) {
      alert('Gagal: ' + (err?.message || 'unknown'));
    } finally {
      setIsConverting(false);
    }
  };

  if (results.length > 0) {
    return (
      <ToolShell title="Split PDF" icon="✂️">
        <ResultList items={results} onDownload={download} onBack={() => setResults([])} />
      </ToolShell>
    );
  }

  return (
    <ToolShell title="Split PDF" icon="✂️">
      <Dropzone onFiles={addFiles} accept="application/pdf" label="Pilih atau seret file PDF" hint="Setiap halaman akan dipisah jadi file terpisah" />
      <FileList files={files} onRemove={removeFile} badge="PDF" />
      {files.length > 0 && (
        <Pressable onPress={convert} disabled={isConverting}>
          <View className={`rounded-2xl py-4 items-center justify-center flex-row mb-6 shadow-sm ${isConverting ? 'bg-line' : 'bg-moss'}`}>
            {isConverting ? (
              <ActivityIndicator color="white" size="small" />
            ) : (
              <Text className="text-base text-white font-semibold">Pisah per Halaman</Text>
            )}
          </View>
        </Pressable>
      )}
    </ToolShell>
  );
}
