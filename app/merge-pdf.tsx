import { useState } from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import { ToolShell } from '../components/ToolShell';
import { Dropzone } from '../components/Dropzone';
import { FileList } from '../components/FileList';
import { ResultList } from '../components/ResultList';
import { FileItem, ResultItem } from '../types';
import { mergePDFs } from '../lib/converter/pdf-tools';
import { formatBytes } from '../lib/utils';
import { useStore } from '../lib/store';

let id = 0;
const uid = () => String(++id);

export default function MergePage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [results, setResults] = useState<ResultItem[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const download = useStore((s) => s.download);

  const addFiles = (items: FileItem[]) => setFiles((prev) => [...prev, ...items]);

  const removeFile = (fileId: string) => setFiles((prev) => prev.filter((f) => f.id !== fileId));

  const convert = async () => {
    if (files.length < 2) { alert('Pilih minimal 2 file PDF'); return; }
    setIsConverting(true);
    try {
      const r = await mergePDFs(files.map((f) => ({ uri: f.uri, name: f.name })));
      setResults([{ id: uid(), name: r.name, size: formatBytes(r.size), badge: 'PDF', uri: r.uri }]);
    } catch (err: any) {
      alert('Gagal: ' + (err?.message || 'unknown'));
    } finally {
      setIsConverting(false);
    }
  };

  if (results.length > 0) {
    return (
      <ToolShell title="Merge PDF" icon="🔗">
        <ResultList items={results} onDownload={download} onBack={() => setResults([])} />
      </ToolShell>
    );
  }

  return (
    <ToolShell title="Merge PDF" icon="🔗">
      <Dropzone onFiles={addFiles} accept="application/pdf" label="Pilih atau seret file PDF" hint="Pilih minimal 2 file PDF untuk digabung" />
      <FileList files={files} onRemove={removeFile} badge="PDF" />
      {files.length > 0 && (
        <Pressable onPress={convert} disabled={isConverting || files.length < 2}>
          <View className={`rounded-2xl py-4 items-center justify-center flex-row mb-6 shadow-sm ${isConverting || files.length < 2 ? 'bg-line' : 'bg-moss'}`}>
            {isConverting ? (
              <ActivityIndicator color="white" size="small" />
            ) : (
              <Text className="text-base text-white font-semibold">Gabung {files.length} PDF</Text>
            )}
          </View>
        </Pressable>
      )}
    </ToolShell>
  );
}
