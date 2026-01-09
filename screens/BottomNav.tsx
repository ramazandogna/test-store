import type { Screen } from '@/efilli-test-store-v2/app/index';
import { Settings, ShoppingCart, Store, TestTube } from 'lucide-react-native';
import {
  Badge,
  Pressable,
  Text,
  View
} from '../components/ui';

interface BottomNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
  cartItemCount: number;
}

export function BottomNav({ currentScreen, onNavigate, cartItemCount }: BottomNavProps) {
  const isActive = (screen: Screen) => {
    if (screen === 'store') {
      return currentScreen === 'store' || currentScreen === 'product-detail' || currentScreen === 'checkout';
    }
    return currentScreen === screen;
  };

  const getColor = (screen: Screen) => {
    return isActive(screen) ? '#6366f1' : '#4b5563';
  };

  return (
    <View className="absolute bottom-0 left-0 right-0 bg-card border-t border-border">
      <View className="flex-row items-center justify-around px-2 py-2">
        {/* Store */}
        <Pressable
          onPress={() => onNavigate('store')}
          className={`flex-1 items-center gap-1 py-2 mx-1 rounded-xl ${
            isActive('store') ? 'bg-primary/10' : ''
          }`}
        >
          <Store size={24} color={getColor('store')} />
          <Text variant="small" className={isActive('store') ? 'text-primary' : 'text-muted-foreground'}>
            Store
          </Text>
        </Pressable>

        {/* Cart */}
        <Pressable
          onPress={() => onNavigate('cart')}
          className={`flex-1 items-center gap-1 py-2 mx-1 rounded-xl ${
            isActive('cart') ? 'bg-primary/10' : ''
          }`}
        >
          <View className="relative">
            <ShoppingCart size={24} color={getColor('cart')} />
            {cartItemCount > 0 && (
              <View className="absolute -top-2 -right-2">
                <Badge variant="destructive" className="w-5 h-5 items-center justify-center p-0">
                  <Text className="text-destructive-foreground text-xs font-bold">{cartItemCount}</Text>
                </Badge>
              </View>
            )}
          </View>
          <Text variant="small" className={isActive('cart') ? 'text-primary' : 'text-muted-foreground'}>
            Cart
          </Text>
        </Pressable>

        {/* CMP Test */}
        <Pressable
          onPress={() => onNavigate('cmp')}
          className={`flex-1 items-center gap-1 py-2 mx-1 rounded-xl ${
            isActive('cmp') ? 'bg-primary/10' : ''
          }`}
        >
          <TestTube size={24} color={getColor('cmp')} />
          <Text variant="small" className={isActive('cmp') ? 'text-primary' : 'text-muted-foreground'}>
            CMP Test
          </Text>
        </Pressable>

        {/* Settings */}
        <Pressable
          onPress={() => onNavigate('settings')}
          className={`flex-1 items-center gap-1 py-2 mx-1 rounded-xl ${
            isActive('settings') ? 'bg-primary/10' : ''
          }`}
        >
          <Settings size={24} color={getColor('settings')} />
          <Text variant="small" className={isActive('settings') ? 'text-primary' : 'text-muted-foreground'}>
            Settings
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
