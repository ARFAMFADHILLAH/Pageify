import { useState } from 'react';
import { View, Text, Pressable, ActivityIndicator, Platform } from 'react-native';
import * as Sharing from 'expo-sharing';
import { ToolShell } from '../components/ToolShell';
import { Dropzone } from '../components/Dropzone';
import { FileList } from '../components/FileList';
import { ResultList } from '../components/ResultList';
import { FileItem, ResultItem, PdfMode } from '../types';
import { convertToPDF, ConvertResult } from '../lib/converter';
import { formatBytes } from '../lib/utils';

let id = 0;
const uid = () => String(++id);

export default function JpgToPdfPage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [results, setResults] = useState<ResultItem[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const [pdfMode, setPdfMode] = useState<PdfMode>('single');

  const addFiles = (items: FileItem[]) => setFiles((prev) => [...prev, ...items]);
  const removeFile = (fileId: string) => setFiles((prev) => prev.filter((f) => f.id !== fileId));

  const convert = async () => {
    if (!files.length) return;
    setIsConverting(true);
    try {
      const r = await convertToPDF(
        files.map((f) => ({ uri: f.uri, name: f.name })),
        pdfMode
      );
      setResults(r.map((x: ConvertResult) => ({ id: uid(), ...x, size: formatBytes(x.size) })));
    } catch (err: any) {
      alert('Gagal: ' + (err?.message || 'unknown'));
    } finally {
      setIsConverting(false);
    }
  };

  const download = async (item: ResultItem) => {
    if (Platform.OS === 'web') {
      const a = document.createElement('a');
      a.href = item.uri; a.download = item.name; a.click();
    } else {
      await Sharing.shareAsync(item.uri, { mimeType: 'application/pdf' });
    }
  };

  if (results.length > 0) {
    return (
      <ToolShell title="JPG to PDF" icon="🖼️">
        <ResultList items={results} onDownload={download} onBack={() => setResults([])} />
      </ToolShell>
    );
  }

  return (
    <ToolShell title="JPG to PDF" icon="🖼️">
      <Dropzone onFiles={addFiles} accept="image/*" label="Pilih atau seret gambar" hint="JPG, PNG, WebP — bebas pilih banyak" />
      <FileList files={files} onRemove={removeFile} badge="IMG" />
      {files.length > 0 && (
        <>
          <View className="mb-4">
            <Text className="text-sm text-ink font-medium mb-2">Mode PDF</Text>
            <View className="flex-row gap-2">
              <Pressable onPress={() => setPdfMode('single')} className="flex-1">
                <View className={`rounded-xl px-4 py-3 border items-center ${pdfMode === 'single' ? 'bg-card border-moss/30 shadow-sm' : 'bg-card/50 border-line/30'}`}>
                  <Text className="text-sm text-ink font-medium">Per halaman</Text>
                </View>
              </Pressable>
              <Pressable onPress={() => setPdfMode('merge')} className="flex-1">
                <View className={`rounded-xl px-4 py-3 border items-center ${pdfMode === 'merge' ? 'bg-card border-moss/30 shadow-sm' : 'bg-card/50 border-line/30'}`}>
                  <Text className="text-sm text-ink font-medium">Gabung jadi satu</Text>
                </View>
              </Pressable>
            </View>
          </View>
          <Pressable onPress={convert} disabled={isConverting}>
            <View className={`rounded-2xl py-4 items-center justify-center flex-row mb-6 shadow-sm ${isConverting ? 'bg-line' : 'bg-moss'}`}>
              {isConverting ? (
                <ActivityIndicator color="white" size="small" />
              ) : (
                <Text className="text-base text-white font-semibold">Konversi ke PDF</Text>
              )}
            </View>
          </Pressable>
        </>
      )}
    </ToolShell>
  );
}
