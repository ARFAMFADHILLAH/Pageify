import { View, Text, TouchableOpacity } from 'react-native';
import { FileItem } from '../types';
import { formatFileSize } from '../lib/utils';

interface Props {
  files: FileItem[];
  onRemove: (id: string) => void;
  badge?: string;
  renderActions?: (file: FileItem) => React.ReactNode;
}

export function FileList({ files, onRemove, badge = 'FILE', renderActions }: Props) {
  if (!files.length) return null;
  return (
    <View className="mb-4">
      {files.map((f) => (
        <View key={f.id} className="flex-row items-center bg-card rounded-xl px-4 py-3 mb-2 border border-line/40 shadow-sm">
          <View className="w-9 h-9 rounded-lg bg-moss/10 items-center justify-center mr-3">
            <Text className="text-moss text-xs font-semibold">{badge}</Text>
          </View>
          <View className="flex-1">
            <Text className="text-sm text-ink font-medium" numberOfLines={1}>{f.name}</Text>
            <Text className="text-xs text-inkTertiary">{formatFileSize(f.size)}</Text>
          </View>
          {renderActions?.(f)}
          <TouchableOpacity onPress={() => onRemove(f.id)} className="w-8 h-8 items-center justify-center ml-2">
            <Text className="text-inkMuted text-lg">✕</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}
