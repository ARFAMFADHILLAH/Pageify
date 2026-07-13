import { useState } from 'react';
import { View, Text, Pressable, ActivityIndicator, TextInput } from 'react-native';
import { ToolShell } from '../components/ToolShell';
import { Dropzone } from '../components/Dropzone';
import { FileList } from '../components/FileList';
import { ResultList } from '../components/ResultList';
import { FileItem, ResultItem } from '../types';
import { addWatermark } from '../lib/converter/pdf-tools';
import { formatBytes } from '../lib/utils';
import { useStore } from '../lib/store';

let id = 0;
const uid = () => String(++id);

export default function WatermarkPage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [results, setResults] = useState<ResultItem[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const [text, setText] = useState('CONFIDENTIAL');
  const download = useStore((s) => s.download);

  const addFiles = (items: FileItem[]) => setFiles((prev) => [...prev, ...items]);
  const removeFile = (fileId: string) => setFiles((prev) => prev.filter((f) => f.id !== fileId));

  const convert = async () => {
    if (!files.length || !text) return;
    setIsConverting(true);
    try {
      const all: ResultItem[] = [];
      for (const f of files) {
        const r = await addWatermark(f.uri, f.name, text);
        all.push({ id: uid(), name: r.name, size: formatBytes(r.size), badge: 'PDF', uri: r.uri });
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
      <ToolShell title="Watermark" icon="💧">
        <ResultList items={results} onDownload={download} onBack={() => setResults([])} />
      </ToolShell>
    );
  }

  return (
    <ToolShell title="Watermark" icon="💧">
      <Dropzone onFiles={addFiles} accept="application/pdf" label="Pilih atau seret file PDF" hint="Tambah watermark teks ke PDF" />
      <FileList files={files} onRemove={removeFile} badge="PDF" />
      {files.length > 0 && (
        <>
          <View className="mb-4">
            <Text className="text-sm text-ink font-medium mb-2">Teks Watermark</Text>
            <TextInput
              className="bg-card rounded-xl px-4 py-3 text-ink text-base border border-line/40"
              value={text}
              onChangeText={setText}
              placeholder="Contoh: CONFIDENTIAL"
              placeholderTextColor="#8a877c"
            />
          </View>
          <Pressable onPress={convert} disabled={isConverting || !text}>
            <View className={`rounded-2xl py-4 items-center justify-center flex-row mb-6 shadow-sm ${isConverting || !text ? 'bg-line' : 'bg-moss'}`}>
              {isConverting ? (
                <ActivityIndicator color="white" size="small" />
              ) : (
                <Text className="text-base text-white font-semibold">Tambah Watermark</Text>
              )}
            </View>
          </Pressable>
        </>
      )}
    </ToolShell>
  );
}
