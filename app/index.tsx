import { View, Text, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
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
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-paper">
      <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
        <View className="py-6 items-center">
  <View className="w-28 h-28 rounded-2xl bg-black items-center justify-center mb-3 shadow-sm overflow-hidden relative">
    <Image 
      source={require('../assets/pageify.png')} 
      style={{
        width: 130,
        height: 130,
        position: 'absolute',
        top: -6, // Mengangkat ikon sedikit ke atas agar pas di tengah
      }}
      resizeMode="contain"
    />
  </View>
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