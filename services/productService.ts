import { collection, getDocs, orderBy, query, Timestamp } from 'firebase/firestore';
import { db } from '../config/firebase.config.ts';
import type { Product } from '../store/useCartStore';

export async function fetchProductsFromFirestore(): Promise<Product[]> {
  try {
    const productsCollection = collection(db, 'products');
    const q = query(productsCollection, orderBy('createdAt', 'asc'));
    const querySnapshot = await getDocs(q);
    
    const products: Product[] = querySnapshot.docs.map((doc) => {
      const data = doc.data();
      
      // Convert Firestore Timestamp to JavaScript Date if needed
      const createdAt = data.createdAt instanceof Timestamp 
        ? data.createdAt.toDate() 
        : data.createdAt;
      
      return {
        id: doc.id,
        ...data,
        createdAt,
      } as Product;
    });
    
    console.log('Products fetched successfully:', products);
    return products;
  } catch (error) {
    console.error('Error fetching products from Firestore:', error);
    // Don't throw - let the store handle with empty array + error state
    return [];
  }
}

export async function getProductById(productId: string): Promise<Product | null> {
  try {
    const productsCollection = collection(db, 'products');
    const querySnapshot = await getDocs(productsCollection);
    
    const product = querySnapshot.docs
      .find((doc) => doc.id === productId)
      ?.data() as Product | undefined;
    
    return product || null;
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
}
