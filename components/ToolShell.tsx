import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Props {
  title: string;
  icon?: string;
  children: React.ReactNode;
}

export function ToolShell({ title, icon, children }: Props) {
  return (
    <SafeAreaView className="flex-1 bg-paper">
      <View className="flex-1 px-4 max-w-2xl w-full mx-auto">
        <View className="py-4 items-center">
          <View className="w-12 h-12 rounded-2xl bg-moss items-center justify-center mb-2 shadow-sm">
            <Text className="text-xl text-white font-semibold">{icon || 'P'}</Text>
          </View>
          <Text className="text-xl text-ink font-semibold tracking-tight">{title}</Text>
        </View>
        {children}
      </View>
    </SafeAreaView>
  );
}
