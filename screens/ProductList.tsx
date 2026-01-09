import type { Product } from '@/store/useCartStore';
import { useProductStore } from '@/store/useProductStore';
import { Image } from 'expo-image';
import { ChevronRight } from 'lucide-react-native';
import {
  Card,
  Pressable,
  ScrollView,
  Spinner,
  Text,
  View
} from '../components/ui';

interface ProductListProps {
  onProductClick: (product: Product) => void;
}

export function ProductList({ onProductClick }: ProductListProps) {
  const { products, loading } = useProductStore();

  if (loading) {
    return (
      <View className="flex-1 bg-background items-center justify-center">
        <Spinner size="large" />
        <Text variant="p" className="mt-4">Loading products...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="bg-card border-b border-border px-6 py-4">
        <Text variant="h3">Efilli Demo Store</Text>
        <Text variant="muted" className="mt-1">Explore our products</Text>
      </View>

      {/* Products List */}
      <ScrollView className="flex-1 p-4">
        {products.map((product) => (
          <Pressable
            key={product.id}
            onPress={() => onProductClick(product)}
          >
            <Card className="mb-4 overflow-hidden">
              <View className="aspect-video bg-muted">
                <Image
                  source={{ uri: product.image }}
                  style={{ width: '100%', height: '100%' }}
                  contentFit="cover"
                />
              </View>
              <View className="p-4">
                <Text variant="large" className="mb-1">{product.name}</Text>
                <View className="flex-row items-center justify-between">
                  <Text className="text-primary font-semibold">${product.price.toFixed(2)}</Text>
                  <View className="flex-row items-center">
                    <Text variant="muted" className="mr-1">View Details</Text>
                    <ChevronRight size={16} color="#6b7280" />
                  </View>
                </View>
              </View>
            </Card>
          </Pressable>
        ))}
        <View className="h-20" />
      </ScrollView>
    </View>
  );
}
