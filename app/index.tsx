import { SafeAreaView, Spinner, Text, View } from '@/efilli-test-store-v2/components/ui';
import {
  BottomNav,
  CartScreen,
  CheckoutScreen,
  CMPTestScreen,
  LoginScreen,
  ProductDetail,
  ProductList,
  SettingsScreen,
} from '@/efilli-test-store-v2/screens';
import { useAuthStore } from '@/store/useAuthStore';
import type { Product } from '@/store/useCartStore';
import { useCartStore } from '@/store/useCartStore';
import { useProductStore } from '@/store/useProductStore';
import { useEffect, useState } from 'react';
import { StatusBar } from 'react-native';

export type { CartItem, Product } from '@/store/useCartStore';

export interface EventLog {
  id: string;
  timestamp: string;
  type: 'firebase' | 'adjust' | 'meta';
  status: 'success' | 'blocked';
  message: string;
}

// Fallback products (untuk dev/test saat Firestore offline)
export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones Pro',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1578517581165-61ec5ab27a19?w=800',
    description: 'Premium wireless headphones with active noise cancellation and 30-hour battery life. Experience studio-quality sound with adaptive EQ technology.'
  },
  {
    id: '2',
    name: 'Smart Watch Ultra',
    price: 399.99,
    image: 'https://images.unsplash.com/photo-1579721840641-7d0e67f1204e?w=800',
    description: 'Advanced fitness tracking, heart rate monitoring, and GPS navigation. Water-resistant design with always-on retina display.'
  },
  {
    id: '3',
    name: 'Pro Laptop 15"',
    price: 1299.99,
    image: 'https://images.unsplash.com/photo-1554125970-e3f2399e937f?w=800',
    description: 'High-performance laptop with 16GB RAM, 512GB SSD, and stunning 4K display. Perfect for creative professionals and developers.'
  },
  {
    id: '4',
    name: 'Flagship Smartphone',
    price: 899.99,
    image: 'https://images.unsplash.com/photo-1646718683720-076fd1c0b3ff?w=800',
    description: 'Latest flagship smartphone with triple-camera system, 5G connectivity, and all-day battery life. Capture stunning photos in any lighting condition.'
  }
];

export type Screen = 'store' | 'product-detail' | 'cart' | 'checkout' | 'cmp' | 'settings';

export default function App() {
  const { cart, addToCart, removeFromCart, clearCart, getTotalItems } = useCartStore();
  const { products: firestoreProducts, loading: productsLoading, fetchProducts } = useProductStore();
  const { isLoggedIn, loading: authLoading, login, loginWithCredentials, initializeAuth } = useAuthStore();
  
  const [currentScreen, setCurrentScreen] = useState<Screen>('store');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [consentStatus, setConsentStatus] = useState<'allowed' | 'denied'>('allowed');
  const [eventLogs, setEventLogs] = useState<EventLog[]>([]);

  // Use Firestore products if available, otherwise use fallback
  const displayProducts = firestoreProducts.length > 0 ? firestoreProducts : products;

  // Initialize Firebase auth on app mount (check existing session)
  useEffect(() => {
    console.log('🚀 App mounted - initializing auth');
    const unsubscribe = initializeAuth();
    
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [initializeAuth]);

  // Fetch products only after auth is checked
  useEffect(() => {
    if (isLoggedIn) {
      console.log('📦 User logged in - fetching products');
      fetchProducts();
    }
  }, [isLoggedIn, fetchProducts]);

  // Monitor auth state changes
  useEffect(() => {
    console.log('📱 Auth state changed:', { isLoggedIn, authLoading });
    if (!isLoggedIn && !authLoading) {
      // User logged out, reset screen to avoid UI errors
      setCurrentScreen('store');
      clearCart();
    }
  }, [isLoggedIn, authLoading]);

  const handleLogin = async (email: string, password: string) => {
    await loginWithCredentials(email, password);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentScreen('product-detail');
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product);
  };

  const handleRemoveFromCart = (productId: string) => {
    removeFromCart(productId);
  };

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleBack = () => {
    if (currentScreen === 'product-detail' || currentScreen === 'checkout') {
      setCurrentScreen('store');
    }
  };

  const addEventLog = (type: 'firebase' | 'adjust' | 'meta') => {
    const newLog: EventLog = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString(),
      type,
      status: consentStatus === 'allowed' ? 'success' : 'blocked',
      message: consentStatus === 'allowed'
        ? `${type.charAt(0).toUpperCase() + type.slice(1)} event sent successfully`
        : `${type.charAt(0).toUpperCase() + type.slice(1)} event blocked by CMP`
    };
    setEventLogs(prev => [newLog, ...prev].slice(0, 20));
  };

  const handleResetConsent = () => {
    setConsentStatus('allowed');
    setEventLogs([]);
  };

  if (!isLoggedIn) {
    return (
      <SafeAreaView className="flex-1 bg-blue-50">
        <StatusBar barStyle="dark-content" />
        {authLoading ? (
          <View className="flex-1 items-center justify-center">
            <Spinner size="large" />
          </View>
        ) : (
          <LoginScreen onLogin={handleLogin} />
        )}
      </SafeAreaView>
    );
  }

  if (productsLoading) {
    return (
      <SafeAreaView className="flex-1 bg-background">
        <StatusBar barStyle="dark-content" />
        <View className="flex-1 items-center justify-center">
          <Spinner size="large" />
          <Text variant="p" className="mt-4">Loading products...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const cartItemCount = getTotalItems();

  return (
    <SafeAreaView className="flex-1 bg-background">
      <StatusBar barStyle="dark-content" />
      <View className="flex-1">
        {currentScreen === 'store' && (
          <ProductList onProductClick={handleProductClick} />
        )}
        {currentScreen === 'product-detail' && selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            onAddToCart={handleAddToCart}
            onBack={handleBack}
          />
        )}
        {currentScreen === 'cart' && (
          <CartScreen
            cart={cart}
            onRemoveItem={handleRemoveFromCart}
            onCheckout={() => setCurrentScreen('checkout')}
          />
        )}
        {currentScreen === 'checkout' && (
          <CheckoutScreen cart={cart} onBack={handleBack} />
        )}
        {currentScreen === 'cmp' && (
          <CMPTestScreen
            consentStatus={consentStatus}
            onToggleConsent={() =>
              setConsentStatus(prev => prev === 'allowed' ? 'denied' : 'allowed')
            }
            onTriggerEvent={addEventLog}
            eventLogs={eventLogs}
          />
        )}
        {currentScreen === 'settings' && (
          <SettingsScreen 
            onResetConsent={handleResetConsent}
            onLogout={() => {
              clearCart();
              setCurrentScreen('store');
              // Force re-check of auth status
              setTimeout(() => {
                // Component will re-render when isLoggedIn changes
              }, 500);
            }}
          />
        )}

        {/* Bottom Navigation */}
        <BottomNav
          currentScreen={currentScreen}
          onNavigate={handleNavigate}
          cartItemCount={cartItemCount}
        />
      </View>
    </SafeAreaView>
  );
}
