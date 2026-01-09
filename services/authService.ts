import { onAuthStateChanged, signInWithEmailAndPassword, signOut, User } from 'firebase/auth';
import { auth } from '../config/firebase.config.ts';

const DEFAULT_EMAIL = process.env.EXPO_PUBLIC_DEFAULT_EMAIL || 'demo@efilli.com';
const DEFAULT_PASSWORD = process.env.EXPO_PUBLIC_DEFAULT_PASSWORD || 'Efilli35';

export async function loginWithDefaultUser(): Promise<User> {
  try {
    console.log('🔐 Attempting login with default user...');
    const userCredential = await signInWithEmailAndPassword(
      auth,
      DEFAULT_EMAIL,
      DEFAULT_PASSWORD
    );
    console.log('✅ Login successful:', userCredential.user.email);
    return userCredential.user;
  } catch (error) {
    console.error('❌ Login error:', error);
    throw error;
  }
}

export async function loginWithCredentials(email: string, password: string): Promise<User> {
  try {
    console.log('🔐 Attempting login with:', email);
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    console.log('✅ Login successful:', userCredential.user.email);
    return userCredential.user;
  } catch (error) {
    console.error('❌ Login error:', error);
    throw error;
  }
}

export async function logout(): Promise<void> {
  try {
    console.log('🔐 Signing out from Firebase...');
    await signOut(auth);
    // Mark that user intentionally logged out
    localStorage.setItem('efilli_logout_flag', 'true');
    console.log('✅ Logout completed, session cleared');
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }
}

export function isUserIntentionallyLoggedOut(): boolean {
  return localStorage.getItem('efilli_logout_flag') === 'true';
}

export function clearLogoutFlag(): void {
  localStorage.removeItem('efilli_logout_flag');
}

export function getCurrentUser(): User | null {
  return auth.currentUser;
}

export function subscribeToAuthChanges(callback: (user: User | null) => void): () => void {
  console.log('📡 Setting up auth state listener');
  return onAuthStateChanged(auth, (user) => {
    console.log('📡 Auth state changed:', user?.email || 'No user');
    callback(user);
  });
}

export function isUserLoggedIn(): boolean {
  return !!auth.currentUser;
}
