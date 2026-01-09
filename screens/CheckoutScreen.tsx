import type { CartItem } from '@/store/useCartStore';
import { useCartStore } from '@/store/useCartStore';
import { ArrowLeft, Check, Package } from 'lucide-react-native';
import { useState } from 'react';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Pressable,
  ScrollView,
  Text,
  View
} from '../components/ui';

interface CheckoutScreenProps {
  cart: CartItem[];
  onBack: () => void;
}

export function CheckoutScreen({ cart, onBack }: CheckoutScreenProps) {
  const { clearCart } = useCartStore();
  const [completed, setCompleted] = useState(false);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    setCompleted(true);
    clearCart();
  };

  if (completed) {
    return (
      <View className="flex-1 bg-card items-center justify-center p-6">
        <View className="w-20 h-20 bg-green-100 rounded-full items-center justify-center mb-4">
          <Check size={40} color="#16a34a" />
        </View>
        <Text variant="h4" className="mb-2">Demo Checkout Complete</Text>
        <Text variant="muted" className="text-center mb-8">
          This is a demonstration. No actual transaction was processed.
        </Text>
        <Button onPress={onBack}>
          <Text>Back to Store</Text>
        </Button>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="flex-row items-center bg-card border-b border-border px-4 py-4">
        <Pressable onPress={onBack} className="p-2 -ml-2 rounded-xl">
          <ArrowLeft size={24} color="#374151" />
        </Pressable>
        <Text variant="large" className="ml-4">Checkout</Text>
      </View>

      <ScrollView className="flex-1 p-4">
        {/* Demo Notice */}
        <Card className="bg-primary/10 border-primary/20 mb-4">
          <CardContent className="py-4">
            <Text className="text-primary text-center">
              This is a demo checkout screen
            </Text>
          </CardContent>
        </Card>

        {/* Order Summary */}
        <Card className="mb-4">
          <CardHeader>
            <View className="flex-row items-center">
              <Package size={20} color="#4b5563" />
              <Text variant="large" className="ml-3">Order Summary</Text>
            </View>
          </CardHeader>
          <CardContent>
            {cart.map((item) => (
              <View key={item.id} className="flex-row justify-between items-start mb-3">
                <View className="flex-1">
                  <Text>{item.name}</Text>
                  <Text variant="muted">Qty: {item.quantity}</Text>
                </View>
                <Text>${(item.price * item.quantity).toFixed(2)}</Text>
              </View>
            ))}

            <View className="border-t border-border pt-3 mt-3">
              <View className="flex-row justify-between items-center">
                <Text variant="large">Total</Text>
                <Text variant="h4">${total.toFixed(2)}</Text>
              </View>
            </View>
          </CardContent>
        </Card>

        {/* Complete Button */}
        <Button onPress={handleCheckout} className="w-full">
          <Text>Complete Demo Checkout</Text>
        </Button>
      </ScrollView>
    </View>
  );
}
