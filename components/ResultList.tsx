import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { ResultItem } from '../types';

interface Props {
  items: ResultItem[];
  onDownload: (item: ResultItem) => void;
  onBack: () => void;
  title?: string;
}

export function ResultList({ items, onDownload, onBack, title }: Props) {
  return (
    <View className="flex-1">
      <View className="flex-row items-center justify-between mb-4">
        <TouchableOpacity 
          onPress={onBack} 
          className="w-9 h-9 rounded-full bg-card items-center justify-center border border-line/40"
        >
          <Text className="text-ink text-sm">←</Text>
        </TouchableOpacity>
        <Text className="text-base text-ink font-semibold">{title || `${items.length} hasil`}</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 16 }} showsVerticalScrollIndicator={false}>
        {items.map((item) => (
          <ResultCard key={item.id} item={item} onDownload={onDownload} />
        ))}
      </ScrollView>
    </View>
  );
}

function ResultCard({ item, onDownload }: { item: ResultItem; onDownload: (item: ResultItem) => void }) {
  const badgeBg = item.badge === 'WEBP' ? 'bg-moss/10' : 'bg-clay/10';
  const badgeText = item.badge === 'WEBP' ? 'text-moss' : 'text-clay';

  return (
    <View className="bg-card rounded-2xl px-4 py-3.5 mb-2.5 border border-line/40 shadow-sm">
      <View className="flex-row items-center">
        <View className={`w-9 h-9 rounded-lg ${badgeBg} items-center justify-center mr-3`}>
          <Text className={`text-xs font-semibold ${badgeText}`}>{item.badge || 'PDF'}</Text>
        </View>
        <View className="flex-1">
          <Text className="text-sm text-ink font-medium" numberOfLines={1}>{item.name}</Text>
          <Text className="text-xs text-inkTertiary">{item.size}</Text>
        </View>
        <TouchableOpacity onPress={() => onDownload(item)} className="bg-moss rounded-xl px-4 py-2">
          <Text className="text-sm text-white font-semibold">↓</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}