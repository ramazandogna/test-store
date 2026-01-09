import { User } from 'firebase/auth';
import { create } from 'zustand';
import { clearLogoutFlag, isUserIntentionallyLoggedOut, loginWithCredentials, loginWithDefaultUser, logout, subscribeToAuthChanges } from '../services/authService';

interface AuthStore {
  user: User | null;
  loading: boolean;
  error: string | null;
  isLoggedIn: boolean;
  
  login: () => Promise<void>;
  loginWithCredentials: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  initializeAuth: () => () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  loading: true, // Start with true - wait for Firebase to check auth state
  error: null,
  isLoggedIn: false,

  login: async () => {
    set({ loading: true, error: null });
    try {
      console.log('🔄 useAuthStore.login() called');
      const user = await loginWithDefaultUser();
      console.log('✅ Auth state updated:', user.email);
      set({ user, isLoggedIn: true, loading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      console.error('❌ Auth store error:', errorMessage);
      set({ error: errorMessage, loading: false });
    }
  },

  loginWithCredentials: async (email: string, password: string) => {
    set({ loading: true, error: null });
    try {
      console.log('🔄 useAuthStore.loginWithCredentials() called');
      const user = await loginWithCredentials(email, password);
      console.log('✅ Auth state updated:', user.email);
      set({ user, isLoggedIn: true, loading: false, error: null });
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Login failed';
      let userFriendlyError = 'Invalid email or password';
      
      if (errorMsg.includes('user-not-found')) {
        userFriendlyError = 'No account found with this email';
      } else if (errorMsg.includes('wrong-password') || errorMsg.includes('invalid-credential')) {
        userFriendlyError = 'Invalid email or password';
      } else if (errorMsg.includes('too-many-requests')) {
        userFriendlyError = 'Too many failed attempts. Please try again later';
      } else if (errorMsg.includes('invalid-email')) {
        userFriendlyError = 'Please enter a valid email';
      }
      
      console.error('❌ Auth store error:', errorMsg);
      set({ error: userFriendlyError, loading: false, isLoggedIn: false });
      throw error; // Re-throw so caller knows it failed
    }
  },

  logout: async () => {
    set({ loading: true });
    try {
      console.log('🔄 useAuthStore.logout() called');
      await logout();
      console.log('✅ Auth logout completed, state updated');
      set({ user: null, isLoggedIn: false, loading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Logout failed';
      console.error('❌ Logout store error:', errorMessage);
      set({ error: errorMessage, loading: false });
    }
  },

  initializeAuth: () => {
    console.log('🔄 initializeAuth() - checking Firebase auth state');
    
    // Check if user intentionally logged out
    if (isUserIntentionallyLoggedOut()) {
      console.log('⏸️ User intentionally logged out, skipping auto-restore');
      clearLogoutFlag();
      set({ user: null, isLoggedIn: false, loading: false });
      return () => {};
    }
    
    // Subscribe to Firebase auth state changes
    const unsubscribe = subscribeToAuthChanges((user) => {
      if (user) {
        console.log('✅ User found in Firebase:', user.email);
        clearLogoutFlag(); // Clear flag if user logs in
        set({ user, isLoggedIn: true, loading: false });
      } else {
        console.log('❌ No user in Firebase');
        set({ user: null, isLoggedIn: false, loading: false });
      }
    });
    
    return unsubscribe;
  },
}));
