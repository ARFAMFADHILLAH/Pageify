import { View, Text } from 'react-native';
import { ToolShell } from '../components/ToolShell';

export default function UnlockPage() {
  return (
    <ToolShell title="Unlock PDF" icon="🔓">
      <View className="flex-1 items-center justify-center px-6">
        <View className="w-16 h-16 rounded-full bg-moss/10 items-center justify-center mb-4">
          <Text className="text-3xl text-moss">🔓</Text>
        </View>
        <Text className="text-lg text-ink font-semibold mb-2">Segera Hadir</Text>
        <Text className="text-sm text-inkTertiary text-center leading-5">
          Fitur buka PDF terkunci akan segera tersedia.
        </Text>
      </View>
    </ToolShell>
  );
}
