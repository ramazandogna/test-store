/**
 * Efilli Mobile CMP SDK - Service Wrapper
 * 
 * This file wraps the official @efilli/react-native-sdk package
 * and provides integration with the app's configuration.
 */

import { EfilliSDK as EfilliSDKNative } from '@efilli/react-native-sdk';

// Re-export types from the official SDK
export {
  Categories, ConsentAction, ConsentResult, EfilliNetwork, EfilliOptions,
  ErrorType,
  getErrorTypeMessage
} from '@efilli/react-native-sdk';

/**
 * Efilli SDK Singleton
 * 
 * Provides access to the official Efilli React Native SDK
 * with app-specific configuration and error handling.
 */
class EfilliSDKWrapper {
  /**
   * Initialize Efilli SDK with configuration from environment variables
   * 
   * @example
   * await EfilliSDK.initialize({
   *   endpointUrl: process.env.EXPO_PUBLIC_EFILLI_ENDPOINT,
   *   language: 'en-US'
   * });
   */
  async initialize(options: {
    endpointUrl: string;
    language: string;
  }): Promise<void> {
    try {
      console.log('🚀 Initializing Efilli SDK...', {
        endpoint: options.endpointUrl,
        language: options.language,
      });

      await EfilliSDKNative.initialize(options);
      
      console.log('✅ Efilli SDK initialized successfully');
    } catch (error) {
      console.error('❌ Efilli SDK initialization failed:', error);
      throw error;
    }
  }

  /**
   * Check if SDK is ready
   */
  async isReady(): Promise<boolean> {
    return await EfilliSDKNative.isReady();
  }

  /**
   * Show consent form to user
   * 
   * @returns ConsentResult with user's choices
   */
  async showConsentForm() {
    console.log('📋 Showing Efilli consent form...');
    
    try {
      const result = await EfilliSDKNative.showConsentForm();
      console.log('✅ Consent form completed:', result.action);
      return result;
    } catch (error) {
      console.error('❌ Error showing consent form:', error);
      throw error;
    }
  }

  /**
   * Get previously stored consent
   */
  async getStoredConsent() {
    console.log('📋 Retrieving stored consent...');
    
    try {
      const consent = await EfilliSDKNative.getStoredConsent();
      
      if (consent) {
        console.log('✅ Found stored consent:', consent.action);
      } else {
        console.log('ℹ️ No stored consent found');
      }
      
      return consent;
    } catch (error) {
      console.error('❌ Error retrieving consent:', error);
      throw error;
    }
  }

  /**
   * Get user UUID (efl-uuid) from WebView localStorage
   * Cached in native storage for performance
   */
  async getEflUuid(): Promise<string | null> {
    console.log('🆔 Retrieving Efilli UUID...');
    
    try {
      const uuid = await EfilliSDKNative.getEflUuid();
      
      if (uuid) {
        console.log('✅ UUID retrieved:', uuid);
      } else {
        console.log('ℹ️ UUID not available yet');
      }
      
      return uuid;
    } catch (error) {
      console.error('❌ Error retrieving UUID:', error);
      throw error;
    }
  }

  /**
   * Change language for consent form
   */
  async changeLanguage(language: string): Promise<void> {
    console.log(`🌍 Changing language to: ${language}`);
    
    try {
      await EfilliSDKNative.changeLanguage(language);
      console.log('✅ Language changed successfully');
    } catch (error) {
      console.error('❌ Error changing language:', error);
      throw error;
    }
  }

  /**
   * Clear all stored data (consent + UUID)
   * Used for "Reset Consent" functionality
   */
  async clearAllData(): Promise<void> {
    console.log('🗑️ Clearing all Efilli data...');
    
    try {
      await EfilliSDKNative.clearAllData();
      console.log('✅ All Efilli data cleared');
    } catch (error) {
      console.error('❌ Error clearing data:', error);
      throw error;
    }
  }

  /**
   * Close SDK and cleanup resources
   */
  async closeSDK(): Promise<void> {
    console.log('🔌 Closing Efilli SDK...');
    
    try {
      await EfilliSDKNative.closeSDK();
      console.log('✅ SDK closed successfully');
    } catch (error) {
      console.error('❌ Error closing SDK:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const EfilliSDK = new EfilliSDKWrapper();

// Export native SDK for advanced use cases
export { EfilliSDKNative };
