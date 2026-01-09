import {
  Button,
  Pressable,
  ScrollView,
  Text,
  View
} from '@/efilli-test-store-v2/components/ui';
import type { Product } from '@/store/useCartStore';
import { useCartStore } from '@/store/useCartStore';
import { Image } from 'expo-image';
import { ArrowLeft, Check, Minus, Plus, ShoppingCart } from 'lucide-react-native';
import { useState } from 'react';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onBack: () => void;
}

export function ProductDetail({ product, onAddToCart, onBack }: ProductDetailProps) {
  const { cart, addToCart, removeFromCart } = useCartStore();
  const [showSuccess, setShowSuccess] = useState(false);
  
  const cartItem = cart.find(item => item.id === product.id);
  const isInCart = !!cartItem;

  const handleAddToCart = () => {
    onAddToCart(product);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };
  
  const handleRemove = () => {
    if (cartItem && cartItem.quantity === 1) {
      removeFromCart(product.id);
    } else {
      // Quantity'yi azaltmak için ürünü çıkar ve tekrar ekle
      removeFromCart(product.id);
      if (cartItem) {
        for (let i = 0; i < cartItem.quantity - 1; i++) {
          addToCart(product);
        }
      }
    }
  };

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="flex-row items-center bg-card border-b border-border px-4 py-4">
        <Pressable onPress={onBack} className="p-2 -ml-2 rounded-xl">
          <ArrowLeft size={24} color="#374151" />
        </Pressable>
        <Text variant="large" className="ml-4">Product Details</Text>
      </View>

      <ScrollView 
        className="flex-1"
        contentContainerClassName="pb-32"
        showsVerticalScrollIndicator={false}
      >
        {/* Product Image */}
        <View className="aspect-square bg-muted">
          <Image
            source={{ uri: product.image }}
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
        </View>

        {/* Product Info */}
        <View className="p-6 bg-card">
          <Text variant="h3" className="mb-2">{product.name}</Text>
          <Text className="text-primary text-xl font-semibold mb-6">${product.price.toFixed(2)}</Text>

          <Text variant="large" className="mb-2">Description</Text>
          <Text variant="p" className="text-muted-foreground leading-6">
            {product.description}
          </Text>
        </View>
      </ScrollView>

      {/* Add to Cart Button - Fixed at Bottom */}
      <View className="absolute bottom-20 left-0 right-0 p-4 bg-card border-t border-border shadow-lg">
        {isInCart ? (
          <View className="gap-3">
            {/* Success Message */}
            <View className="flex-row items-center justify-center bg-green-50 py-2 rounded-lg">
              <Check size={20} color="#16a34a" />
              <Text className="text-green-700 font-semibold ml-2">In Cart</Text>
            </View>
            
            {/* Quantity Controls */}
            <View className="flex-row items-center gap-3">
              <Pressable
                onPress={handleRemove}
                className="flex-1 bg-muted py-4 rounded-lg items-center justify-center"
              >
                <Minus size={24} color="#374151" />
              </Pressable>
              
              <View className="px-6 py-4 bg-primary/10 rounded-lg">
                <Text variant="large" className="text-primary font-bold">
                  {cartItem?.quantity || 0}
                </Text>
              </View>
              
              <Pressable
                onPress={handleAddToCart}
                className="flex-1 bg-primary py-4 rounded-lg items-center justify-center"
              >
                <Plus size={24} color="white" />
              </Pressable>
            </View>
          </View>
        ) : (
          <Button
            onPress={handleAddToCart}
            size="lg"
            className="w-full"
          >
            <View className="flex-row items-center justify-center gap-2">
              {showSuccess ? (
                <>
                  <Check size={24} color="white" />
                  <Text className="text-white text-base font-semibold">Added to Cart!</Text>
                </>
              ) : (
                <>
                  <ShoppingCart size={24} color="white" />
                  <Text className="text-white text-base font-semibold">Add to Cart - ${product.price.toFixed(2)}</Text>
                </>
              )}
            </View>
          </Button>
        )}
      </View>
    </View>
  );
}
