import { View, Text, Pressable } from 'react-native';

interface Props {
  icon: string;
  label: string;
  desc: string;
  href: string;
  onPress: (href: string) => void;
}

export function ToolCard({ icon, label, desc, href, onPress }: Props) {
  return (
    <Pressable onPress={() => onPress(href)} className="flex-1">
      {({ pressed }) => (
        <View className={`bg-card rounded-2xl px-4 py-5 border ${pressed ? 'border-mossLight bg-cardActive' : 'border-line/40'} shadow-sm`}>
          <View className="w-10 h-10 rounded-xl bg-moss/10 items-center justify-center mb-3">
            <Text className="text-lg text-moss">{icon}</Text>
          </View>
          <Text className="text-sm text-ink font-semibold mb-1">{label}</Text>
          <Text className="text-xs text-inkTertiary leading-4">{desc}</Text>
        </View>
      )}
    </Pressable>
  );
}
