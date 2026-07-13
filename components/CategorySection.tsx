import { View, Text } from 'react-native';
import { ToolCard } from './ToolCard';

interface ToolDef {
  icon: string;
  label: string;
  desc: string;
  href: string;
}

interface Props {
  title: string;
  tools: ToolDef[];
  onNavigate: (href: string) => void;
}

export function CategorySection({ title, tools, onNavigate }: Props) {
  return (
    <View className="mb-6">
      <Text className="text-base text-ink font-semibold mb-3 tracking-tight">{title}</Text>
      <View className="flex-row flex-wrap gap-3">
        {tools.map((tool) => (
          <View key={tool.href} style={{ width: '47%' }}>
            <ToolCard {...tool} onPress={onNavigate} />
          </View>
        ))}
      </View>
    </View>
  );
}
