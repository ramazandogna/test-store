import { useApp } from "@/context/AppContext";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "@/efilli-test-store-v2/components/ui";
import { products } from "@/efilli-test-store-v2/constants/Products";
import { Alert, Image } from "react-native";

export default function StoreScreen() {
  const { addToCart } = useApp();

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart(product);
    Alert.alert("Success", `${product.name} added to cart!`);
  };

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      {/* Header */}
      <View className="bg-card border-b border-border px-6 py-4">
        <Text variant="h2" className="text-foreground">Efilli Demo Store</Text>
        <Text variant="muted" className="mt-1">Explore our products</Text>
      </View>

      {/* Products List */}
      <ScrollView className="flex-1" contentContainerClassName="p-4">
        {products.map((product) => (
          <Card key={product.id} className="mb-4">
            <View className="aspect-video overflow-hidden bg-muted rounded-t-xl">
              <Image
                source={{ uri: product.image }}
                className="w-full h-full"
                resizeMode="cover"
              />
            </View>
            <CardHeader>
              <CardTitle>{product.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <Text variant="small" className="text-muted-foreground mb-3">
                {product.description.substring(0, 100)}...
              </Text>
              <View className="flex-row items-center justify-between">
                <Text variant="large" className="text-primary font-semibold">
                  ${product.price.toFixed(2)}
                </Text>
                <Button onPress={() => handleAddToCart(product)} size="sm">
                  <Text>Add to Cart</Text>
                </Button>
              </View>
            </CardContent>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
