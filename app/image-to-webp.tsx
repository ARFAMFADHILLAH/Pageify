import { useState } from 'react';
import { View, Text, Pressable, ActivityIndicator, Platform } from 'react-native';
import * as Sharing from 'expo-sharing';
import { ToolShell } from '../components/ToolShell';
import { Dropzone } from '../components/Dropzone';
import { FileList } from '../components/FileList';
import { ResultList } from '../components/ResultList';
import { FileItem, ResultItem } from '../types';
import { convertToWebP } from '../lib/converter';
import { formatBytes } from '../lib/utils';

let id = 0;
const uid = () => String(++id);

export default function ImageToWebpPage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [results, setResults] = useState<ResultItem[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const [quality, setQuality] = useState(80);

  const addFiles = (items: FileItem[]) => setFiles((prev) => [...prev, ...items]);
  const removeFile = (fileId: string) => setFiles((prev) => prev.filter((f) => f.id !== fileId));

  const convert = async () => {
    if (!files.length) return;
    setIsConverting(true);
    try {
      const items: ResultItem[] = [];
      for (const f of files) {
        const { uri, size } = await convertToWebP(f.uri, quality);
        items.push({
          id: uid(),
          name: f.name.replace(/\.[^/.]+$/, '') + '.webp',
          size: formatBytes(size),
          badge: 'WEBP' as const,
          uri,
        });
      }
      setResults(items);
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
      await Sharing.shareAsync(item.uri, { mimeType: 'image/webp' });
    }
  };

  if (results.length > 0) {
    return (
      <ToolShell title="Image to WebP" icon="🌐">
        <ResultList items={results} onDownload={download} onBack={() => setResults([])} />
      </ToolShell>
    );
  }

  return (
    <ToolShell title="Image to WebP" icon="🌐">
      <Dropzone onFiles={addFiles} accept="image/*" label="Pilih atau seret gambar" hint="JPG, PNG, WebP — bebas pilih banyak" />
      <FileList files={files} onRemove={removeFile} badge="IMG" />
      {files.length > 0 && (
        <>
          <QualitySlider value={quality} onChange={setQuality} />
          <Pressable onPress={convert} disabled={isConverting}>
            <View className={`rounded-2xl py-4 items-center justify-center flex-row mb-6 shadow-sm ${isConverting ? 'bg-line' : 'bg-moss'}`}>
              {isConverting ? (
                <ActivityIndicator color="white" size="small" />
              ) : (
                <Text className="text-base text-white font-semibold">Konversi ke WebP</Text>
              )}
            </View>
          </Pressable>
        </>
      )}
    </ToolShell>
  );
}

function QualitySlider({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const Slider = require('@react-native-community/slider').default;

  return (
    <View className="mb-4">
      <View className="flex-row justify-between items-center mb-2">
        <Text className="text-sm text-ink font-medium">Kualitas WebP</Text>
        <View className="bg-moss/10 rounded-lg px-2.5 py-0.5">
          <Text className="text-xs text-moss font-semibold">{value}%</Text>
        </View>
      </View>
      <Slider
        minimumValue={10} maximumValue={100} step={1} value={value}
        onValueChange={onChange}
        minimumTrackTintColor="#3c5a45"
        maximumTrackTintColor="#dcd5c4"
        thumbTintColor="#3c5a45"
      />
      <View className="flex-row justify-between mt-1">
        <Text className="text-xs text-inkMuted">Kecil</Text>
        <Text className="text-xs text-inkMuted">Besar</Text>
      </View>
    </View>
  );
}
