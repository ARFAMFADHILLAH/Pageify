import { create } from 'zustand';
import { Platform } from 'react-native';
import * as Sharing from 'expo-sharing';
import { FileItem, ResultItem } from '../types';

interface State {
  files: FileItem[];
  results: ResultItem[];
  isConverting: boolean;
  addFiles: (items: FileItem[]) => void;
  removeFile: (id: string) => void;
  clearFiles: () => void;
  setResults: (items: ResultItem[]) => void;
  clearResults: () => void;
  setIsConverting: (v: boolean) => void;
  download: (item: ResultItem) => Promise<void>;
}

export const useStore = create<State>((set) => ({
  files: [],
  results: [],
  isConverting: false,

  addFiles: (items) => set((s) => ({ files: [...s.files, ...items] })),
  removeFile: (id) => set((s) => ({ files: s.files.filter((f) => f.id !== id) })),
  clearFiles: () => set({ files: [] }),
  setResults: (results) => set({ results }),
  clearResults: () => set({ results: [] }),
  setIsConverting: (isConverting) => set({ isConverting }),

  download: async (item) => {
    if (Platform.OS === 'web') {
      const a = document.createElement('a');
      a.href = item.uri; a.download = item.name; a.click();
    } else {
      const mime = item.badge === 'PDF' ? 'application/pdf' : 'image/webp';
      await Sharing.shareAsync(item.uri, { mimeType: mime });
    }
  },
}));
