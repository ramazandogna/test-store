import type { CartItem } from '@/store/useCartStore';
import { Image } from 'expo-image';
import { ShoppingBag, Trash2 } from 'lucide-react-native';
import {
  Button,
  Card,
  Pressable,
  ScrollView,
  Text,
  View
} from '../components/ui';

interface CartScreenProps {
  cart: CartItem[];
  onRemoveItem: (productId: number) => void;
  onCheckout: () => void;
}

export function CartScreen({ cart, onRemoveItem, onCheckout }: CartScreenProps) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <View className="flex-1 bg-background">
        {/* Header */}
        <View className="bg-card border-b border-border px-6 py-4">
          <Text variant="h3">Shopping Cart</Text>
        </View>

        {/* Empty State */}
        <View className="flex-1 items-center justify-center px-6">
          <View className="w-20 h-20 bg-muted rounded-full items-center justify-center mb-4">
            <ShoppingBag size={40} color="#9ca3af" />
          </View>
          <Text variant="large" className="mb-2">Your cart is empty</Text>
          <Text variant="muted" className="text-center">
            Add some products to get started
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="bg-card border-b border-border px-6 py-4">
        <Text variant="h3">Shopping Cart</Text>
        <Text variant="muted" className="mt-1">
          {cart.length} {cart.length === 1 ? 'item' : 'items'}
        </Text>
      </View>

      {/* Cart Items */}
      <ScrollView className="flex-1 p-4">
        {cart.map((item) => (
          <Card key={item.id} className="p-4 mb-3">
            <View className="flex-row">
              {/* Product Image */}
              <View className="w-20 h-20 rounded-xl overflow-hidden bg-muted">
                <Image
                  source={{ uri: item.image }}
                  style={{ width: '100%', height: '100%' }}
                  contentFit="cover"
                />
              </View>

              {/* Product Info */}
              <View className="flex-1 ml-4">
                <Text variant="large" className="mb-1" numberOfLines={1}>
                  {item.name}
                </Text>
                <Text className="text-primary font-semibold mb-2">
                  ${item.price.toFixed(2)}
                </Text>
                <Text variant="muted">Qty: {item.quantity}</Text>
              </View>

              {/* Remove Button */}
              <Pressable
                onPress={() => onRemoveItem(item.id)}
                className="p-2"
              >
                <Trash2 size={20} color="#ef4444" />
              </Pressable>
            </View>
          </Card>
        ))}
        <View className="h-32" />
      </ScrollView>

      {/* Checkout Section */}
      <View className="absolute bottom-20 left-0 right-0 bg-card border-t border-border p-4">
        <View className="flex-row justify-between items-center mb-4">
          <Text variant="p">Total</Text>
          <Text variant="h4">${total.toFixed(2)}</Text>
        </View>
        <Button onPress={onCheckout} className="w-full">
          <Text>Proceed to Checkout</Text>
        </Button>
      </View>
    </View>
  );
}
