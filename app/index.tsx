import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { CategorySection } from '../components/CategorySection';

const CATEGORIES = [
  {
    title: 'Convert to PDF',
    tools: [
      { icon: '🖼️', label: 'JPG to PDF', desc: 'Konversi gambar JPG ke PDF', href: '/jpg-to-pdf' },
      { icon: '🌐', label: 'Image to WebP', desc: 'Konversi gambar ke WebP', href: '/image-to-webp' },
    ],
  },
  {
    title: 'Convert from PDF',
    tools: [
      { icon: '🖼️', label: 'PDF to JPG', desc: 'Konversi PDF ke gambar JPG', href: '/pdf-to-jpg' },
    ],
  },
  {
    title: 'Organize PDF',
    tools: [
      { icon: '🔗', label: 'Merge PDF', desc: 'Gabungkan beberapa file PDF', href: '/merge-pdf' },
      { icon: '✂️', label: 'Split PDF', desc: 'Pisahkan PDF per halaman', href: '/split-pdf' },
    ],
  },
  {
    title: 'Edit PDF',
    tools: [
      { icon: '🔄', label: 'Rotate PDF', desc: 'Putar halaman PDF', href: '/rotate-pdf' },
      { icon: '💧', label: 'Watermark', desc: 'Tambah watermark ke PDF', href: '/watermark' },
    ],
  },
];

export default function Dashboard() {
  return (
    <SafeAreaView className="flex-1 bg-paper">
      <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
        <View className="py-6 items-center">
          <View className="w-14 h-14 rounded-2xl bg-moss items-center justify-center mb-3 shadow-sm">
            <Text className="text-2xl text-white font-semibold">P</Text>
          </View>
          <Text className="text-3xl text-ink font-semibold tracking-tight">Pageify</Text>
          <Text className="text-sm text-inkSecondary mt-1 text-center max-w-xs">
            Tools PDF & gambar gratis — langsung di browser
          </Text>
        </View>

        {CATEGORIES.map((cat) => (
          <CategorySection
            key={cat.title}
            title={cat.title}
            tools={cat.tools}
            onNavigate={(href) => router.push(href as any)}
          />
        ))}

        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
