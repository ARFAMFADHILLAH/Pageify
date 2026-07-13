import { useState, useCallback } from 'react';
import { View, Text, Pressable, Platform as RNPlatform } from 'react-native';
import { FileItem } from '../types';

interface Props {
  onFiles: (files: FileItem[]) => void;
  accept?: string;
  label?: string;
  hint?: string;
}

export function Dropzone({ onFiles, accept = 'image/*,application/pdf', label, hint }: Props) {
  const [dragging, setDragging] = useState(false);

  const pick = useCallback(async () => {
    if (RNPlatform.OS === 'web') {
      const input = document.createElement('input');
      input.type = 'file';
      input.multiple = true;
      input.accept = accept;
      input.onchange = () => {
        const items: FileItem[] = [];
        const fileList = input.files;
        if (fileList) {
          for (let i = 0; i < fileList.length; i++) {
            const f = fileList[i];
            items.push({ id: String(Math.random()), name: f.name, size: f.size, uri: URL.createObjectURL(f) });
          }
        }
        if (items.length) onFiles(items);
      };
      input.click();
    } else {
      const { launchImageLibraryAsync } = await import('expo-image-picker');
      const result = await launchImageLibraryAsync({ mediaTypes: ['images'], allowsMultipleSelection: true, quality: 1 });
      if (!result.canceled) {
        const items: FileItem[] = result.assets.map((a) => ({
          id: String(Math.random()), name: a.fileName || 'file', size: a.fileSize || 0, uri: a.uri,
        }));
        if (items.length) onFiles(items);
      }
    }
  }, [onFiles, accept]);

  const handleDragOver = (e: any) => { e.preventDefault(); setDragging(true); };
  const handleDragLeave = () => setDragging(false);
  const handleDrop = (e: any) => {
    e.preventDefault(); setDragging(false);
    const items: FileItem[] = [];
    const dtFiles: FileList | null = e.dataTransfer?.files;
    if (dtFiles) {
      for (let i = 0; i < dtFiles.length; i++) {
        const f = dtFiles[i];
        items.push({ id: String(Math.random()), name: f.name, size: f.size, uri: URL.createObjectURL(f) });
      }
    }
    if (items.length) onFiles(items);
  };

  const attrs = RNPlatform.OS === 'web' ? { onDragOver: handleDragOver, onDragLeave: handleDragLeave, onDrop: handleDrop } : {};

  return (
    <Pressable onPress={pick} {...(attrs as any)}>
      {({ pressed }) => (
        <View className={`rounded-2xl border-2 border-dashed px-6 py-10 items-center justify-center transition-all
          ${dragging ? 'border-moss bg-moss/10' : pressed ? 'border-mossLight bg-cardActive' : 'border-line bg-card'}`}
        >
          <View className={`w-16 h-16 rounded-full items-center justify-center mb-3 ${dragging ? 'bg-moss' : 'bg-moss/10'}`}>
            <Text className={`text-3xl ${dragging ? 'text-white' : 'text-moss'}`}>+</Text>
          </View>
          <Text className="text-base text-ink font-medium">{label || 'Pilih atau seret file'}</Text>
          {hint && <Text className="text-sm text-inkTertiary mt-1">{hint}</Text>}
        </View>
      )}
    </Pressable>
  );
}
