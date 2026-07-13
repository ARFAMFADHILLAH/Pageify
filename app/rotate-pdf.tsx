import { useState } from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import { ToolShell } from '../components/ToolShell';
import { Dropzone } from '../components/Dropzone';
import { FileList } from '../components/FileList';
import { ResultList } from '../components/ResultList';
import { FileItem, ResultItem } from '../types';
import { rotatePDF } from '../lib/converter/pdf-tools';
import { formatBytes } from '../lib/utils';
import { useStore } from '../lib/store';

let id = 0;
const uid = () => String(++id);
const ANGLES = [90, 180, 270] as const;

export default function RotatePage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [results, setResults] = useState<ResultItem[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const [angle, setAngle] = useState<90 | 180 | 270>(90);
  const download = useStore((s) => s.download);

  const addFiles = (items: FileItem[]) => setFiles((prev) => [...prev, ...items]);
  const removeFile = (fileId: string) => setFiles((prev) => prev.filter((f) => f.id !== fileId));

  const convert = async () => {
    if (!files.length) return;
    setIsConverting(true);
    try {
      const all: ResultItem[] = [];
      for (const f of files) {
        const r = await rotatePDF(f.uri, f.name, angle);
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
      <ToolShell title="Rotate PDF" icon="🔄">
        <ResultList items={results} onDownload={download} onBack={() => setResults([])} />
      </ToolShell>
    );
  }

  return (
    <ToolShell title="Rotate PDF" icon="🔄">
      <Dropzone onFiles={addFiles} accept="application/pdf" label="Pilih atau seret file PDF" hint="Putar halaman PDF sesuai kebutuhan" />
      <FileList files={files} onRemove={removeFile} badge="PDF" />
      {files.length > 0 && (
        <>
          <View className="mb-4">
            <Text className="text-sm text-ink font-medium mb-2">Sudut Putar</Text>
            <View className="flex-row gap-2">
              {ANGLES.map((a) => (
                <Pressable key={a} onPress={() => setAngle(a)} className="flex-1">
                  <View className={`rounded-xl px-4 py-3 border items-center ${angle === a ? 'bg-card border-moss/30 shadow-sm' : 'bg-card/50 border-line/30'}`}>
                    <Text className="text-sm text-ink font-medium">{a}°</Text>
                  </View>
                </Pressable>
              ))}
            </View>
          </View>
          <Pressable onPress={convert} disabled={isConverting}>
            <View className={`rounded-2xl py-4 items-center justify-center flex-row mb-6 shadow-sm ${isConverting ? 'bg-line' : 'bg-moss'}`}>
              {isConverting ? (
                <ActivityIndicator color="white" size="small" />
              ) : (
                <Text className="text-base text-white font-semibold">Putar PDF</Text>
              )}
            </View>
          </Pressable>
        </>
      )}
    </ToolShell>
  );
}
