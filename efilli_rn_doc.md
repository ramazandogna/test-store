# React Native Efilli SDK

A comprehensive React Native SDK for managing user consent preferences in mobile applications, with full support for both iOS and Android platforms. This SDK provides GDPR/CCPA compliance features with a customizable WebView-based consent form.

## Overview

The Efilli SDK provides a robust and customizable solution for collecting and managing user consent for data processing, tracking, and other privacy-related functions in React Native applications. The SDK handles the presentation of consent choices, secure local storage of user preferences, comprehensive error reporting, and provides an easy-to-use TypeScript-first API for seamless integration.

## Features

### Core Functionality
- ✅ **Cross-platform support** (iOS 12.0+ and Android 5.0+)
- ✅ **WebView-based consent form** with JavaScript bridge communication
- ✅ **Secure local storage** (UserDefaults on iOS, SharedPreferences on Android)
- ✅ **Full TypeScript support** with type-safe API and declarations
- ✅ **Comprehensive error handling** with detailed error types and reporting
- ✅ **Network connectivity detection** with connection type identification
- ✅ **Automatic error reporting** to monitoring service
- ✅ **WebView data clearing** for privacy compliance
- ✅ **Multi-language support** with dynamic language switching
- ✅ **UUID caching and retrieval** from WebView localStorage
- ✅ **Protected consent flow** - prevents accidental dismissal via back button/gestures
- ✅ **Simple integration** with minimal setup required


## ⚠️ License & Usage Restrictions

**IMPORTANT: This SDK is proprietary software licensed under the Efilli Proprietary License Agreement.**

By using this SDK, you agree to the following terms:

### ✅ Allowed Use
- Integrate the SDK into your mobile applications
- Use the SDK for consent management purposes
- Distribute the SDK as part of your compiled applications

### ❌ Prohibited Actions
- **Modify, reverse engineer, decompile, or disassemble** the SDK
- **Remove or alter** copyright, trademark, or proprietary notices
- **Redistribute, sublicense, or share** the SDK with third parties
- **Use the SDK** to create competing products or services
- **Extract or copy** SDK source code for use outside your licensed application
- **Circumvent** any license key validation or protection mechanisms

### 📄 Full License Terms
For complete terms and conditions, please refer to the [LICENSE](./LICENSE) file.

### 💼 Commercial Licensing
For commercial use or enterprise licensing inquiries, contact: **info@efilli.com**

### 🔒 Security & Confidentiality
The SDK implementation details are confidential. Unauthorized distribution or modification is prohibited and may result in immediate license termination and legal action.

---

## Requirements

- **iOS**: 12.0+ (Swift 5.0+)
- **Android**: 5.0+ (API level 21+, Kotlin 1.7+)
- **React Native**: 0.64.0+
- **React**: 16.8.0+
- **Node.js**: 16.0+ (for development)

### Compatibility Matrix

| Platform | Minimum | Tested | Recommended |
|----------|---------|--------|-------------|
| **React** | 16.8.0 (Hooks) | 16.8 - 19.0 | 18.0+ |
| **React Native** | 0.64.0 (2021) | 0.64 - 0.74 | 0.72+ |
| **iOS** | 12.0 | 12.0 - 17.0 | 14.0+ |
| **Android** | 5.0 (API 21) | API 21 - 34 | API 29+ (Android 10) |
| **Node.js** | 16.0 | 16.x - 20.x | 18.0+ |

## Installation

### Package Details

- **Package Name**: `@efilli/react-native-sdk`
- **Version**: `1.2.0`
- **Size**: ~44KB (compressed tarball)
- **Registry**: GitHub Packages
- **Distribution**: Minified bundle + Type definitions
- **Protection**: ProGuard (Android) + Terser (JS) + Optimization (iOS)

### From GitHub Packages Registry

> **Note:** This package is published on GitHub Packages Registry. Configure your `.npmrc`:
> 
> ```
> //npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
> @efilli:registry=https://npm.pkg.github.com/
> ```
> Replace `YOUR_GITHUB_TOKEN` with a GitHub personal access token with `read:packages` scope.

```bash
npm install @efilli/react-native-sdk
# or
yarn add @efilli/react-native-sdk
```

> **🔒 Security Note:** The distributed package contains only:
> - Minified JavaScript bundle (`dist/index.js`)
> - TypeScript type definitions (`lib/**/*.d.ts`)
> - Native iOS/Android binaries (optimized and obfuscated)
> - No TypeScript source code included for protection

### iOS Setup

1. **CocoaPods Installation**:
   ```bash
   cd ios && pod install
   ```

2. **Swift Configuration**: The SDK uses Swift 5.0+. Ensure your Podfile includes:
   ```ruby
   use_frameworks! :linkage => :static
   # or
   use_modular_headers!
   ```

3. **iOS Deployment Target**: Ensure your `ios/Podfile` has:
   ```ruby
   platform :ios, '12.0'
   ```

### Android Setup

1. **Minimum SDK**: Ensure your `android/build.gradle` has:
   ```gradle
   android {
       compileSdkVersion 34
       defaultConfig {
           minSdkVersion 21
           targetSdkVersion 34
       }
   }
   ```

2. **Kotlin Support**: The SDK requires Kotlin 1.7.0+. This is automatically handled by the SDK's build configuration.

3. **Clean Build** (if needed):
   ```bash
   cd android && ./gradlew clean
   ```

## Quick Start

### 1. Initialize the SDK

```typescript
import { EfilliSDK } from '@efilli/react-native-sdk';

async function initializeConsentSDK() {
  try {
    await EfilliSDK.initialize({
      endpointUrl: 'https://consent.efilli.com/your-consent-form',
      language: 'en-US'
    });
    console.log('✅ Efilli SDK initialized successfully');
  } catch (error) {
    console.error('❌ Failed to initialize Efilli SDK:', error);
  }
}
```

### 2. Show Consent Form

```typescript
async function showConsentForm() {
  try {
    const result = await EfilliSDK.showConsentForm();
    console.log('User consent result:', result);
    
    // Handle different consent actions
    switch (result.action) {
      case 'accept-all':
        enableAllFeatures(result.data);
        break;
      case 'reject-all':
        disableOptionalFeatures();
        break;
      case 'save':
        applyCustomConsent(result.data);
        break;
      case 'saved-consent':
        handleExistingConsent(result.data);
        break;
    }
  } catch (error) {
    console.error('Error showing consent form:', error);
  }
}
```

> **⚠️ Important**: The consent screen is **protected from accidental dismissal**:
> - **Android**: Back button and back gestures are blocked. Users must click a consent button (Save, Accept All, or Reject All) to close the screen.
> - **iOS**: Swipe-to-dismiss is disabled (iOS 13+). Users must click a consent button to close the screen.
> - This ensures users make an **explicit consent choice** and prevents app stalls from improper dismissal.

### 3. Check Existing Consent

```typescript
async function checkExistingConsent() {
  try {
    const storedConsent = await EfilliSDK.getStoredConsent();
    
    if (storedConsent) {
      console.log('Existing consent found:', storedConsent);
      return storedConsent;
    } else {
      console.log('No existing consent - first time user');
      return null;
    }
  } catch (error) {
    console.error('Error checking stored consent:', error);
    return null;
  }
}
```

### 4. Retrieve User UUID

```typescript
async function getUserUUID() {
  try {
    const uuid = await EfilliSDK.getEflUuid();
    
    if (uuid) {
      console.log('User UUID:', uuid);
      // Use UUID for analytics, user tracking, etc.
      return uuid;
    } else {
      console.log('UUID not available yet - may need to show consent form first');
      return null;
    }
  } catch (error) {
    console.error('Error retrieving UUID:', error);
    return null;
  }
}
```

> **💡 Tip**: The UUID is automatically cached when:
> - User submits consent (Save, Accept All, Reject All)
> - Consent form page loads (auto-cached after 1 second)
> - First time calling `getEflUuid()` (reads from WebView and caches)
> 
> The cached UUID persists across app sessions and is cleared when calling `clearAllData()`.

## Integration with App Tracking Transparency (ATT)

> 📱 **iOS Only**: App Tracking Transparency (ATT) is an **iOS 14+ exclusive feature**. This section is only relevant for **iOS builds of React Native apps**. Android and other platforms do not require ATT, though they should still use EfilliKit for consent management.

The Efilli SDK works alongside Apple's App Tracking Transparency (ATT) framework to provide comprehensive user privacy management for iOS builds. Understanding how they work together is crucial for proper implementation when building React Native apps for iOS.

### Understanding the Relationship

- **ATT** is Apple's framework that requires apps to get user permission before tracking them across apps and websites owned by other companies
- **EfilliKit** manages user consent preferences for various tracking categories (functional, marketing, etc.)
- **ATT provides IDFA** (Identifier for Advertisers) when authorized, while **EfilliKit tracks user consent preferences**
- **They are NOT the same** - EfilliKit is not ATT, and ATT is not a consent management platform
- **They should work together** to provide complete privacy compliance

### Key Differences

| Feature | ATT | EfilliKit |
|---------|-----|-----------|
| Purpose | Authorization to access IDFA | Granular consent management |
| Platform | iOS 14+ only | iOS, Android, Web |
| Required by Apple | Yes, for cross-app tracking | No (optional) |
| What it provides | IDFA / tracking status | Detailed consent preferences |
| UI Type | System dialog (one-time) | Customizable web-based form |
| Categories | Single tracking permission | Multiple (essential, functional, marketing, other) |

### Installation

Add both packages to your React Native project:

```bash
npm install @efilli/react-native-sdk react-native-tracking-transparency
# or
yarn add @efilli/react-native-sdk react-native-tracking-transparency
```

Install iOS pods:

```bash
cd ios && pod install
```

### Platform Configuration

**iOS Configuration (Info.plist)** ⚠️ Required for iOS builds only

Add the ATT usage description to your `ios/YourApp/Info.plist`:

```xml
<key>NSUserTrackingUsageDescription</key>
<string>We use tracking to provide personalized ads and improve your app experience. Your consent preferences can be managed in settings.</string>
```

> **Note**: This configuration is **only needed for iOS**. If you're building for iOS, this is **mandatory** if you plan to use IDFA or track users across apps.

**Android Configuration** ✅ No ATT Required

Android doesn't require ATT (it's iOS-only), but you should still respect user consent preferences collected via EfilliKit. The `react-native-tracking-transparency` package will be ignored on Android builds.

### Implementation Flow

**Step 1: Request ATT Authorization First (iOS only)**

Always request ATT authorization before showing EfilliKit on iOS. This is the proper flow recommended by Apple.

```typescript
import { Platform } from 'react-native';
import { requestTrackingPermission, getTrackingStatus } from 'react-native-tracking-transparency';
import { EfilliSDK } from '@efilli/react-native-sdk';

class ConsentManager {
  async requestUserConsent() {
    if (Platform.OS === 'ios') {
      // iOS: Request ATT first
      await this.requestATTAuthorization();
    } else {
      // Android: Skip ATT and go to EfilliKit
      await this.showEfilliKitConsent();
    }
  }

  async requestATTAuthorization() {
    try {
      // Wait a bit before showing ATT (Apple recommendation)
      await new Promise(resolve => setTimeout(resolve, 1000));

      const trackingStatus = await requestTrackingPermission();
      console.log('ATT Status:', trackingStatus);

      // Possible values: 'authorized', 'denied', 'restricted', 'unavailable'

      // Step 2: Show EfilliKit after ATT
      await this.showEfilliKitConsent();

    } catch (error) {
      console.error('Error requesting ATT:', error);
      // Still show EfilliKit even if ATT fails
      await this.showEfilliKitConsent();
    }
  }

  async showEfilliKitConsent() {
    try {
      await EfilliSDK.initialize({
        endpointUrl: 'https://your-consent-form-url.com',
        language: 'en-US',
      });

      const result = await EfilliSDK.showConsentForm();
      console.log('Consent result:', result);
    } catch (error) {
      console.error('Error showing EfilliKit:', error);
    }
  }
}

export default new ConsentManager();
```

**Step 2: Handle Combined Consent**

Respect both ATT and EfilliKit preferences when implementing tracking.

```typescript
import { Platform } from 'react-native';
import { getTrackingStatus } from 'react-native-tracking-transparency';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { EfilliSDK, ConsentResult, Categories } from '@efilli/react-native-sdk';

class ConsentManager {
  async handleConsentDecision(result: ConsentResult) {
    switch (result.action) {
      case 'save':
      case 'saved-consent':
        if (result.data) {
          await this.applyTrackingPreferences(result.data);
        }
        break;

      case 'accept-all':
        // User accepted all categories
        // Still check ATT status before using IDFA on iOS
        await this.handleAcceptAll();
        break;

      case 'reject-all':
        // User rejected all optional tracking
        await this.handleRejectAll();
        break;
    }
  }

  async applyTrackingPreferences(data: Categories) {
    console.log('Marketing:', data.marketing);
    console.log('Functional:', data.functional);
    console.log('Other:', data.other);

    if (Platform.OS === 'ios') {
      // On iOS, check both ATT and EfilliKit consent
      const attStatus = await getTrackingStatus();

      if (attStatus === 'authorized' && data.marketing) {
        // ✅ Both ATT and EfilliKit marketing consent granted
        // You CAN use IDFA for tracking
        const idfa = await this.getIDFA();
        console.log('Using IDFA:', idfa);
        await this.enableFullTracking(idfa);

      } else if (data.marketing) {
        // ⚠️ EfilliKit marketing consent given, but ATT denied
        // Use custom identifier (NOT IDFA)
        const customId = await this.getOrCreateCustomIdentifier();
        console.log('Using custom ID:', customId);
        await this.enableLimitedTracking(customId);

      } else {
        // ❌ User declined marketing tracking
        console.log('Marketing tracking disabled');
        await this.disableMarketingTracking();
      }
    } else {
      // On Android, only check EfilliKit consent
      if (data.marketing) {
        // Use Android Advertising ID or custom identifier
        const advertisingId = await this.getAndroidAdvertisingId();
        console.log('Using Android Advertising ID:', advertisingId);
        await this.enableFullTracking(advertisingId);
      } else {
        console.log('Marketing tracking disabled');
        await this.disableMarketingTracking();
      }
    }

    // Handle other consent categories
    if (data.functional) {
      await this.enableFunctionalTracking();
    } else {
      await this.disableFunctionalTracking();
    }
  }

  async handleAcceptAll() {
    console.log('User accepted all tracking');

    if (Platform.OS === 'ios') {
      const attStatus = await getTrackingStatus();

      if (attStatus === 'authorized') {
        const idfa = await this.getIDFA();
        console.log('Accept All - Using IDFA:', idfa);
        await this.enableFullTracking(idfa);
      } else {
        const customId = await this.getOrCreateCustomIdentifier();
        console.log('Accept All - Using custom ID:', customId);
        await this.enableLimitedTracking(customId);
      }
    } else {
      const advertisingId = await this.getAndroidAdvertisingId();
      await this.enableFullTracking(advertisingId);
    }
  }

  async handleRejectAll() {
    console.log('User rejected all optional tracking');
    await this.disableAllOptionalTracking();
  }

  // Helper function to get IDFA on iOS
  async getIDFA(): Promise<string> {
    const { getAdvertisingId } = require('react-native-tracking-transparency');
    return await getAdvertisingId();
  }

  // Helper function to manage custom identifiers
  async getOrCreateCustomIdentifier(): Promise<string> {
    const key = 'customTrackingIdentifier';
    let customId = await AsyncStorage.getItem(key);

    if (!customId) {
      customId = this.generateUUID();
      await AsyncStorage.setItem(key, customId);
    }

    return customId;
  }

  generateUUID(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  async getAndroidAdvertisingId(): Promise<string> {
    // Use Google Advertising ID on Android
    // Add @react-native-community/google-signin or react-native-device-info
    // This is a placeholder - implement based on your ad SDK
    return 'android-advertising-id-placeholder';
  }

  async enableFullTracking(identifier: string) {
    // Implement your full tracking logic here
    console.log('Enabling full tracking with ID:', identifier);
    // TODO: Initialize your analytics/tracking SDKs
  }

  async enableLimitedTracking(identifier: string) {
    // Implement limited tracking logic (no IDFA)
    console.log('Enabling limited tracking with ID:', identifier);
    // TODO: Initialize your analytics with limited tracking
  }

  async disableMarketingTracking() {
    // Disable marketing tracking
    console.log('Disabling marketing tracking');
    // TODO: Disable marketing features
  }

  async enableFunctionalTracking() {
    // Enable functional cookies/tracking
    console.log('Enabling functional tracking');
    // TODO: Enable functional features
  }

  async disableFunctionalTracking() {
    // Disable functional tracking
    console.log('Disabling functional tracking');
    // TODO: Disable functional features
  }

  async disableAllOptionalTracking() {
    // Disable all non-essential tracking
    console.log('Disabling all optional tracking');
    // TODO: Disable all optional tracking
  }
}

export default new ConsentManager();
```

### Complete Integration Example

Here's a complete React Native app example showing how to manage both ATT and EfilliKit together:

```typescript
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { requestTrackingPermission, getTrackingStatus } from 'react-native-tracking-transparency';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { EfilliSDK, ConsentResult, Categories } from '@efilli/react-native-sdk';

const ConsentManagerApp = () => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [attStatus, setAttStatus] = useState<string>('unknown');
  const [consentData, setConsentData] = useState<ConsentResult | null>(null);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    setIsLoading(true);

    try {
      // Initialize EfilliKit
      await EfilliSDK.initialize({
        endpointUrl: 'https://your-consent-form-url.com',
        language: 'en-US',
      });

      setIsInitialized(true);

      // Check ATT status on iOS
      if (Platform.OS === 'ios') {
        const status = await getTrackingStatus();
        setAttStatus(status);
      } else {
        setAttStatus('not-applicable');
      }

      // Check for existing consent
      const storedConsent = await EfilliSDK.getStoredConsent();
      if (storedConsent) {
        setConsentData(storedConsent);
        console.log('✅ Found existing consent');
      }

    } catch (error) {
      console.error('Initialization failed:', error);
      Alert.alert('Error', 'Failed to initialize consent manager');
    } finally {
      setIsLoading(false);
    }
  };

  const requestConsent = async () => {
    setIsLoading(true);

    try {
      if (Platform.OS === 'ios') {
        // Step 1: Request ATT on iOS
        await requestATTPermission();
      }

      // Step 2: Show EfilliKit
      await showConsentForm();

    } catch (error) {
      console.error('Error requesting consent:', error);
      Alert.alert('Error', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const requestATTPermission = async () => {
    try {
      const currentStatus = await getTrackingStatus();

      if (currentStatus === 'not-determined') {
        // Wait before showing ATT (Apple recommendation)
        await new Promise(resolve => setTimeout(resolve, 1000));

        const newStatus = await requestTrackingPermission();
        setAttStatus(newStatus);
        console.log('ATT Status:', newStatus);
      } else {
        setAttStatus(currentStatus);
      }
    } catch (error) {
      console.error('ATT Error:', error);
    }
  };

  const showConsentForm = async () => {
    try {
      const result = await EfilliSDK.showConsentForm();
      setConsentData(result);
      await handleConsentResult(result);

      Alert.alert(
        'Consent Updated',
        `Action: ${result.action}\n${
          result.data
            ? `Marketing: ${result.data.marketing ? 'Yes' : 'No'}`
            : 'No data'
        }`
      );
    } catch (error) {
      console.error('Error showing consent form:', error);
      throw error;
    }
  };

  const handleConsentResult = async (result: ConsentResult) => {
    if (!result.data) return;

    const data = result.data;

    if (Platform.OS === 'ios') {
      const status = await getTrackingStatus();

      if (status === 'authorized' && data.marketing) {
        console.log('✅ Full tracking enabled (iOS)');
        // Use IDFA for tracking
      } else if (data.marketing) {
        console.log('⚠️ Limited tracking enabled (iOS)');
        // Use custom identifier
      } else {
        console.log('❌ Marketing tracking disabled (iOS)');
      }
    } else {
      // Android
      if (data.marketing) {
        console.log('✅ Marketing tracking enabled (Android)');
      } else {
        console.log('❌ Marketing tracking disabled (Android)');
      }
    }
  };

  const clearConsent = async () => {
    Alert.alert(
      'Clear Consent',
      'This will remove all stored consent preferences. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            try {
              await EfilliSDK.clearAllData();
              setConsentData(null);
              Alert.alert('Success', 'Consent data cleared');
            } catch (error) {
              Alert.alert('Error', error.message);
            }
          },
        },
      ]
    );
  };

  if (isLoading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Consent Manager</Text>

      <View style={styles.statusCard}>
        <Text style={styles.statusTitle}>Status</Text>
        <Text style={styles.statusText}>
          Platform: {Platform.OS.toUpperCase()}
        </Text>
        {Platform.OS === 'ios' && (
          <Text style={styles.statusText}>
            ATT Status: {attStatus}
          </Text>
        )}
        <Text style={styles.statusText}>
          SDK: {isInitialized ? '✅ Ready' : '❌ Not Ready'}
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Request Consent"
          onPress={requestConsent}
          disabled={!isInitialized}
        />

        {Platform.OS === 'ios' && (
          <Button
            title="Check ATT Status"
            onPress={async () => {
              const status = await getTrackingStatus();
              setAttStatus(status);
              Alert.alert('ATT Status', status);
            }}
          />
        )}

        <Button
          title="Clear Consent"
          onPress={clearConsent}
          disabled={!isInitialized}
          color="#ff6b6b"
        />
      </View>

      {consentData && (
        <View style={styles.consentCard}>
          <Text style={styles.consentTitle}>Current Consent</Text>
          <Text style={styles.consentText}>Action: {consentData.action}</Text>
          {consentData.data && (
            <>
              <Text style={styles.consentText}>
                Essential: {consentData.data.essential ? '✅' : '❌'}
              </Text>
              <Text style={styles.consentText}>
                Functional: {consentData.data.functional ? '✅' : '❌'}
              </Text>
              <Text style={styles.consentText}>
                Marketing: {consentData.data.marketing ? '✅' : '❌'}
              </Text>
              <Text style={styles.consentText}>
                Other: {consentData.data.other ? '✅' : '❌'}
              </Text>
            </>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#333',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  statusCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  statusText: {
    fontSize: 16,
    marginBottom: 5,
    color: '#666',
  },
  buttonContainer: {
    gap: 15,
    marginBottom: 20,
  },
  consentCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  consentTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  consentText: {
    fontSize: 16,
    marginBottom: 10,
    color: '#666',
  },
});

export default ConsentManagerApp;
```

### Additional Dependencies

Add these packages for the complete implementation:

```json
{
  "dependencies": {
    "@efilli/react-native-sdk": "^1.0.0",
    "react-native-tracking-transparency": "^0.1.2",
    "@react-native-async-storage/async-storage": "^1.19.0"
  }
}
```

Install the packages:

```bash
npm install react-native-tracking-transparency @react-native-async-storage/async-storage
# or
yarn add react-native-tracking-transparency @react-native-async-storage/async-storage

# iOS only - install pods
cd ios && pod install
```

### Best Practices

1. **Request ATT First (iOS only)** - Always show the ATT dialog before presenting EfilliKit on iOS
2. **Respect Both Permissions** - Only use IDFA when BOTH ATT is authorized AND user consented to marketing via EfilliKit
3. **Provide Custom Identifiers** - Use app-specific identifiers when ATT is denied but user consents to tracking
4. **Platform-Specific Logic** - Handle iOS (ATT required) and Android (no ATT) appropriately using `Platform.OS`
5. **Be Transparent** - Clearly explain what data you collect and how you use it in both ATT description and EfilliKit form
6. **Developer Responsibility** - You are responsible for correctly using UIDs (from ATT or custom) based on user tracking preferences
7. **Don't Skip Steps** - Never bypass ATT if you plan to use IDFA, even if EfilliKit consent is granted
8. **Handle All States** - Plan for all combinations: ATT granted/denied × EfilliKit accept/reject
9. **Respect User Changes** - Allow users to modify consent preferences at any time through your app settings
10. **Test on Real Devices** - ATT only works on real iOS devices (iOS 14+), not simulators

### Common Scenarios

| Platform | ATT Status | EfilliKit Marketing | What to Use |
|----------|------------|-------------------|-------------|
| iOS | ✅ authorized | ✅ Accepted | IDFA |
| iOS | ✅ authorized | ❌ Rejected | No tracking |
| iOS | ❌ denied | ✅ Accepted | Custom identifier |
| iOS | ❌ denied | ❌ Rejected | No tracking |
| iOS | ⏸ not-determined | ⏸ Not Set | Request both |
| Android | N/A | ✅ Accepted | Android Ad ID or Custom ID |
| Android | N/A | ❌ Rejected | No tracking |

### Testing

**iOS Testing:**
- ATT dialogs only appear on real devices running iOS 14+
- In iOS Settings > Privacy > Tracking, you can reset all ATT permissions for testing
- Use Xcode's Console to see debug logs
- Test all ATT status combinations: authorized, denied, restricted, not-determined

**Android Testing:**
- EfilliKit works the same on Android, but there's no ATT requirement
- Test with Google Advertising ID or custom identifiers
- Ensure consent preferences are respected across app sessions

**Reset Permissions for Testing:**

```typescript
// iOS Settings > Privacy > Tracking > Reset All Tracking Permissions

// Or programmatically check status
import { getTrackingStatus } from 'react-native-tracking-transparency';

const checkStatus = async () => {
  const status = await getTrackingStatus();
  console.log('Current ATT Status:', status);
  // Possible values: 'authorized', 'denied', 'not-determined', 'restricted'
};
```

> ⚠️ **Critical**: EfilliKit is NOT a replacement for ATT. They serve different purposes and must work together on iOS. ATT provides the tracking identifier (IDFA), while EfilliKit manages granular consent preferences. You must implement both on iOS and respect both when tracking users.

## Complete API Reference

### EfilliSDK

#### `initialize(options: EfilliOptions): Promise<void>`

Initializes the SDK with required configuration.

**Parameters:**
- `options.endpointUrl` (string): URL to your consent form webpage
- `options.language` (string): Language code for localization (e.g., 'en-US', 'fr-FR', 'de-DE')

**Throws:**
- `INVALID_PARAMETERS`: Missing required parameters
- `INVALID_URL`: Malformed URL provided

#### `isReady(): Promise<boolean>`

Returns the initialization status of the SDK.

**Returns:** `true` if initialized and ready for use.

#### `showConsentForm(): Promise<ConsentResult>`

Displays the consent form WebView and returns user's choice.

**Returns:** ConsentResult object with user's consent decisions.

**Throws:**
- `NOT_INITIALIZED`: SDK not initialized
- `NO_ACTIVITY`: No activity available (Android)
- `SHOW_CONSENT_ERROR`: Error displaying consent form

#### `getStoredConsent(): Promise<ConsentResult | null>`

Retrieves previously stored consent choices.

**Returns:** ConsentResult object or null if no consent stored.

#### `changeLanguage(language: string): Promise<void>`

Updates the language for the consent form.

**Parameters:**
- `language` (string): New language code

**Throws:**
- `NOT_INITIALIZED`: SDK not initialized
- `CHANGE_LANGUAGE_ERROR`: Error changing language

#### `clearAllData(): Promise<void>`

Clears all stored consent data and resets SDK state.

**Throws:**
- `CLEAR_DATA_ERROR`: Error clearing data

#### `closeSDK(): Promise<void>`

Properly closes and cleans up SDK resources, including WebView data.

**Throws:**
- `CLOSE_SDK_ERROR`: Error closing SDK

#### `getEflUuid(): Promise<string | null>`

Retrieves the `efl-uuid` from WebView localStorage with intelligent caching.

**Returns:** UUID string if available, or `null` if not found.

**Caching Strategy:**
1. First checks native cache (UserDefaults/SharedPreferences)
2. If not cached, reads from WebView localStorage
3. Automatically caches UUID for future retrieval
4. Proactively caches UUID when user makes consent choices

**Throws:**
- `NOT_INITIALIZED`: SDK not initialized

**Example:**
```typescript
const uuid = await EfilliSDK.getEflUuid();
if (uuid) {
  console.log('User UUID:', uuid);
} else {
  console.log('UUID not available yet');
}
```

### EfilliNetwork

Network utilities for error reporting and connection detection.

#### `postError(errorType: string, errorMessage: string, errorStack: string): Promise<boolean>`

Reports errors to the monitoring service.

**Returns:** `true` if error reported successfully.

#### `getConnectionType(): Promise<string>`

Returns current network connection type.

**Returns:** Connection type string: `'WIFI'`, `'2G'`, `'3G'`, `'4G'`, `'5G'`, `'CELLULAR'`, `'NO_INTERNET'`, or `'UNKNOWN'`.

## Data Models

### ConsentResult

```typescript
interface ConsentResult {
  action: ConsentAction;
  data: Categories | null;
}
```

### ConsentAction

```typescript
enum ConsentAction {
  SAVE = 'save',              // User saved custom preferences
  SAVED_CONSENT = 'saved-consent',  // Existing consent loaded
  REJECT_ALL = 'reject-all',  // User rejected all optional categories
  ACCEPT_ALL = 'accept-all'   // User accepted all categories
}
```

### Categories

```typescript
interface Categories {
  essential: boolean;   // Always true - required for app functionality
  functional: boolean;  // Optional - enhances user experience
  marketing: boolean;   // Optional - marketing and advertising
  other: boolean;      // Optional - other tracking/analytics
}
```

### EfilliOptions

```typescript
interface EfilliOptions {
  endpointUrl: string;  // URL to your consent form
  language: string;     // Language code (e.g., 'en-US')
}
```

## Error Types

The SDK provides comprehensive error handling with the following error types:

- `INVALID_MESSAGE_TYPE`: Invalid message from consent form
- `INVALID_MESSAGE_FORMAT`: Malformed JSON from consent form
- `NETWORK_ERROR`: Network connectivity issues
- `STORAGE_ERROR`: Local storage operation failed
- `INVALID_PARAMETERS`: Missing or incorrect parameters
- `NOT_INITIALIZED`: SDK not properly initialized
- `NOT_CONFIGURED`: SDK missing required configuration
- `INVALID_URL`: Malformed or missing URL
- `NATIVE_MODULE_UNAVAILABLE`: React Native module not linked

## Creating Your Consent Form

Your consent form webpage must communicate with the SDK using the JavaScript bridge. Here's the complete implementation:

### Universal JavaScript Bridge

```javascript
// Universal function that works on both iOS and Android
function sendConsentToNative(action, categories) {
  const consentData = {
    action: action,
    data: {
      essential: true,  // Always true
      functional: categories.functional || false,
      marketing: categories.marketing || false,
      other: categories.other || false
    }
  };
  
  const message = JSON.stringify(consentData);
  
  // iOS WebKit bridge
  if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.eventListener) {
    window.webkit.messageHandlers.eventListener.postMessage(message);
    return;
  }
  
  // Android bridge
  if (window.android && window.android.postMessage) {
    window.android.postMessage(message);
    return;
  }
  
  // iOS alternative bridge
  if (window.EfilliSDK && window.EfilliSDK.sendConsent) {
    window.EfilliSDK.sendConsent(consentData);
    return;
  }
  
  console.error('No native bridge available');
}

// Language detection
function getLanguage() {
  return window.efilliLanguageContent || navigator.language || 'en-US';
}
```

### Example Consent Form Implementation

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Consent Form</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        .button { padding: 10px 20px; margin: 10px; border: none; border-radius: 5px; }
        .accept { background-color: #4CAF50; color: white; }
        .reject { background-color: #f44336; color: white; }
        .save { background-color: #2196F3; color: white; }
    </style>
</head>
<body>
    <h1>Privacy Consent</h1>
    
    <div>
        <h3>Essential Cookies</h3>
        <p>Required for basic app functionality</p>
        <input type="checkbox" id="essential" checked disabled> Always enabled
    </div>
    
    <div>
        <h3>Functional Cookies</h3>
        <p>Enhance your experience with additional features</p>
        <input type="checkbox" id="functional"> Enable functional cookies
    </div>
    
    <div>
        <h3>Marketing Cookies</h3>
        <p>Help us show you relevant content and advertisements</p>
        <input type="checkbox" id="marketing"> Enable marketing cookies
    </div>
    
    <div>
        <h3>Other Tracking</h3>
        <p>Analytics and performance tracking</p>
        <input type="checkbox" id="other"> Enable other tracking
    </div>
    
    <div style="margin-top: 30px;">
        <button class="button accept" onclick="acceptAll()">Accept All</button>
        <button class="button reject" onclick="rejectAll()">Reject All</button>
        <button class="button save" onclick="savePreferences()">Save Preferences</button>
    </div>

    <script>
        // Check for existing consent data and populate form
        window.addEventListener('load', function() {
            // This would be called by the native side if there's existing consent
            // sendConsentToNative('saved-consent', existingConsent);
        });

        function acceptAll() {
            sendConsentToNative('accept-all', {
                functional: true,
                marketing: true,
                other: true
            });
        }

        function rejectAll() {
            sendConsentToNative('reject-all', {
                functional: false,
                marketing: false,
                other: false
            });
        }

        function savePreferences() {
            sendConsentToNative('save', {
                functional: document.getElementById('functional').checked,
                marketing: document.getElementById('marketing').checked,
                other: document.getElementById('other').checked
            });
        }

        // Include the universal bridge function here
        function sendConsentToNative(action, categories) {
            // ... (implementation from above)
        }
    </script>
</body>
</html>
```

## Platform-Specific Implementation Details

### iOS Implementation

#### Core Architecture
- **WebView**: Uses `WKWebView` with custom `WKUserContentController`
- **Storage**: `UserDefaults` with custom keys for isolation
- **Communication**: `WKScriptMessageHandler` with message name `eventListener`
- **Data Clearing**: Comprehensive `WKWebsiteDataStore` clearing
- **Error Reporting**: Network requests to monitoring endpoint
- **Dismissal Protection**: `isModalInPresentation = true` prevents swipe-to-dismiss (iOS 13+)
- **UUID Caching**: Auto-cached from localStorage on page load and after consent submission

#### Security & Optimization
- **Whole-Module Optimization**: Enabled for maximum performance and protection
- **Strip Swift Symbols**: Debug symbols removed from release builds
- **Dead Code Elimination**: Unused code automatically removed
- **Swift Version**: 5.0+ with backward compatibility
- **Build Artifacts**: Only compiled frameworks included in package
- **Source Protection**: Swift source code excluded from distribution

### Android Implementation

#### Core Architecture
- **WebView**: Standard Android `WebView` with JavaScript interface
- **Storage**: `SharedPreferences` in private mode
- **Communication**: JavaScript interface named `android`
- **Activity Management**: Custom `EfilliConsentActivity` extends `AppCompatActivity` for modern features
- **Data Clearing**: Comprehensive WebView data and cache clearing
- **Back Button Protection**: 
  - Modern approach: `OnBackPressedCallback` for Android 13+ (recommended)
  - Legacy fallback: `onBackPressed()` override for older versions
  - Both methods block back button/gesture to prevent accidental dismissal
  - Consent screen only closes via explicit button interactions (Save, Accept All, Reject All)
- **UUID Caching**: Auto-cached from localStorage on page load and after consent submission

#### Security & Optimization (ProGuard)
- **ProGuard Obfuscation**: Comprehensive rules for release builds
- **Class Name Obfuscation**: Internal implementation classes renamed
- **Method Optimization**: Unused methods removed
- **String Encryption**: Sensitive strings protected
- **Stack Trace Preservation**: React Native bridge classes kept intact
- **Public API Protection**: Exported methods remain accessible
- **Build Artifacts**: Only `.so` libraries and obfuscated `.aar` included
- **Source Protection**: Kotlin source code excluded from distribution

### JavaScript Layer Protection

- **Terser Minification**: Advanced compression and mangling
- **Variable Mangling**: Internal variables renamed to short names
- **Dead Code Removal**: Unused code eliminated
- **Comment Stripping**: All comments removed
- **React Native Compatibility**: CommonJS modules preserved
- **Bundle Size**: ~14KB minified (from ~50KB source)
- **Type Definitions**: Preserved for developer experience
- **Source Maps**: Not included for security

## Advanced Configuration

### Custom Error Handling

```typescript
import { EfilliSDK, ErrorType, getErrorTypeMessage } from '@efilli/react-native-sdk';

async function handleSDKErrors() {
  try {
    await EfilliSDK.showConsentForm();
  } catch (error) {
    const errorMessage = getErrorTypeMessage(error.code);
    console.error('SDK Error:', errorMessage);
    
    // Custom error handling based on error type
    switch (error.code) {
      case ErrorType.NETWORK_ERROR:
        // Handle network issues
        showOfflineMessage();
        break;
      case ErrorType.NOT_INITIALIZED:
        // Reinitialize SDK
        await initializeSDK();
        break;
      default:
        // Generic error handling
        showGenericError(errorMessage);
    }
  }
}
```

### Debugging and Monitoring

#### iOS Debugging
- Check Xcode console for logs with prefixes: `📢`, `✅`, `❌`, `⚠️`
- Filter for: "EfilliConsentViewController", "RNReactNativeEfilliSdk"

#### Android Debugging
- Filter LogCat for tags: "EfilliSDK", "EfilliConsentActivity", "EfilliNetworkManager"
- Look for logs with emojis: `📢`, `✅`, `❌`, `⚠️`

### Performance Optimization

1. **Initialize Early**: Call `initialize()` in your app's entry point
2. **Cache Consent**: Store consent results to avoid repeated forms
3. **Network Optimization**: Error reporting is done asynchronously
4. **Memory Management**: SDK automatically cleans up WebView resources

## Complete Example App

```tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Button,
  Text,
  StyleSheet,
  Alert,
  ScrollView,
  Switch,
  ActivityIndicator,
} from 'react-native';
import { EfilliSDK, EfilliNetwork, ConsentResult } from '@efilli/react-native-sdk';

const ConsentManagerApp = () => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [consentData, setConsentData] = useState<ConsentResult | null>(null);
  const [connectionType, setConnectionType] = useState<string>('unknown');

  useEffect(() => {
    initializeSDK();
    checkConnection();
  }, []);

  const initializeSDK = async () => {
    try {
      setIsLoading(true);
      
      await EfilliSDK.initialize({
        endpointUrl: 'https://consent.efilli.com/demo-form',
        language: 'en-US'
      });
      
      setIsInitialized(true);
      
      // Check for existing consent
      const storedConsent = await EfilliSDK.getStoredConsent();
      if (storedConsent) {
        setConsentData(storedConsent);
        console.log('✅ Found existing consent:', storedConsent);
      } else {
        console.log('ℹ️ No existing consent found');
      }
    } catch (error) {
      console.error('❌ Initialization failed:', error);
      Alert.alert('Initialization Error', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const checkConnection = async () => {
    try {
      const type = await EfilliNetwork.getConnectionType();
      setConnectionType(type);
    } catch (error) {
      console.error('Error checking connection:', error);
    }
  };

  const handleShowConsentForm = async () => {
    try {
      setIsLoading(true);
      const result = await EfilliSDK.showConsentForm();
      setConsentData(result);
      
      Alert.alert(
        'Consent Updated', 
        `Action: ${result.action}\n${result.data ? 
          `Marketing: ${result.data.marketing ? 'Yes' : 'No'}` : 
          'No data'}`
      );
    } catch (error) {
      console.error('❌ Error showing consent form:', error);
      Alert.alert('Error', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearData = async () => {
    Alert.alert(
      'Clear Consent Data',
      'This will remove all stored consent preferences. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            try {
              await EfilliSDK.clearAllData();
              setConsentData(null);
              Alert.alert('Success', 'Consent data cleared');
            } catch (error) {
              Alert.alert('Error', error.message);
            }
          },
        },
      ]
    );
  };

  const handleChangeLanguage = async (language: string) => {
    try {
      await EfilliSDK.changeLanguage(language);
      Alert.alert('Success', `Language changed to ${language}`);
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  if (isLoading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loadingText}>Loading Efilli SDK...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Efilli Consent Manager</Text>
      
      <View style={styles.statusCard}>
        <Text style={styles.statusTitle}>Status</Text>
        <Text style={styles.statusText}>
          SDK: {isInitialized ? '✅ Initialized' : '❌ Not Initialized'}
        </Text>
        <Text style={styles.statusText}>
          Connection: {connectionType}
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Show Consent Form"
          onPress={handleShowConsentForm}
          disabled={!isInitialized}
        />
        
        <Button
          title="Clear Consent Data"
          onPress={handleClearData}
          disabled={!isInitialized}
          color="#ff6b6b"
        />
      </View>

      <View style={styles.languageContainer}>
        <Text style={styles.sectionTitle}>Language Options</Text>
        <View style={styles.languageButtons}>
          <Button title="EN" onPress={() => handleChangeLanguage('en-US')} />
          <Button title="FR" onPress={() => handleChangeLanguage('fr-FR')} />
          <Button title="DE" onPress={() => handleChangeLanguage('de-DE')} />
        </View>
      </View>

      {consentData && (
        <View style={styles.consentCard}>
          <Text style={styles.consentTitle}>Current Consent</Text>
          <Text style={styles.consentText}>Action: {consentData.action}</Text>
          
          {consentData.data && (
            <View style={styles.categoriesContainer}>
              <Text style={styles.categoriesTitle}>Categories:</Text>
              <View style={styles.categoryRow}>
                <Text>Essential:</Text>
                <Switch value={consentData.data.essential} disabled />
              </View>
              <View style={styles.categoryRow}>
                <Text>Functional:</Text>
                <Switch value={consentData.data.functional} disabled />
              </View>
              <View style={styles.categoryRow}>
                <Text>Marketing:</Text>
                <Switch value={consentData.data.marketing} disabled />
              </View>
              <View style={styles.categoryRow}>
                <Text>Other:</Text>
                <Switch value={consentData.data.other} disabled />
              </View>
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#333',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  statusCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  statusText: {
    fontSize: 16,
    marginBottom: 5,
    color: '#666',
  },
  buttonContainer: {
    gap: 15,
    marginBottom: 20,
  },
  languageContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  languageButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  consentCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  consentTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  consentText: {
    fontSize: 16,
    marginBottom: 15,
    color: '#666',
  },
  categoriesContainer: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 15,
  },
  categoriesTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
});

export default ConsentManagerApp;
```

## Testing

### Automated Testing (CI/CD)

The SDK includes comprehensive CI/CD testing:

**Continuous Integration (`ci.yml`)**
- Runs on every push to main/develop branches
- TypeScript compilation checks
- ESLint validation
- Package structure verification

**Release Testing (`publish.yml`)**
- Runs before publishing to registry
- Full test suite execution
- Build artifact validation
- Protection mechanism verification

### Unit Testing Setup (For App Developers)

```bash
npm install --save-dev jest @testing-library/react-native
```

```typescript
// __tests__/EfilliSDK.test.ts
import { EfilliSDK } from '@efilli/react-native-sdk';

describe('EfilliSDK', () => {
  it('should initialize with valid parameters', async () => {
    await expect(EfilliSDK.initialize({
      endpointUrl: 'https://example.com/consent',
      language: 'en-US'
    })).resolves.not.toThrow();
  });

  it('should reject with invalid URL', async () => {
    await expect(EfilliSDK.initialize({
      endpointUrl: 'invalid-url',
      language: 'en-US'
    })).rejects.toThrow();
  });

  it('should retrieve stored consent', async () => {
    const consent = await EfilliSDK.getStoredConsent();
    expect(consent).toBeDefined();
  });

  it('should cache UUID after consent', async () => {
    const uuid = await EfilliSDK.getEflUuid();
    expect(typeof uuid === 'string' || uuid === null).toBe(true);
  });
});
```

### Integration Testing

Test the consent flow in a real React Native environment:

1. **Initialize SDK** with your test consent form URL
2. **Show consent form** and verify WebView loads correctly
3. **Test user interactions** (accept, reject, save)
4. **Verify data persistence** across app restarts
5. **Test error scenarios** (network failures, invalid responses)
6. **Test UUID caching** and retrieval
7. **Test back button protection** (Android)
8. **Test dismissal protection** (iOS)

### Testing Protection Mechanisms

**Verify JavaScript Minification:**
```bash
# Check that dist/index.js is minified
npm pack --dry-run
tar -tzf efilli-react-native-sdk-*.tgz | grep dist/index.js
# File should exist and be small (~14KB)
```

**Verify Android ProGuard:**
```bash
# Check that ProGuard rules exist
cat android/proguard-rules.pro
# Should contain comprehensive obfuscation rules
```

**Verify iOS Optimization:**
```bash
# Check Podspec for optimization settings
cat RNReactNativeEfilliSdk.podspec | grep -A 5 pod_target_xcconfig
# Should include SWIFT_OPTIMIZATION_LEVEL and DEPLOYMENT_POSTPROCESSING
```

### Testing Compatibility

**Test on Multiple React Native Versions:**
```bash
# Test with RN 0.64 (minimum)
npx react-native init TestApp --version 0.64.0
cd TestApp && npm install @efilli/react-native-sdk

# Test with RN 0.72 (recommended)
npx react-native init TestApp --version 0.72.0
cd TestApp && npm install @efilli/react-native-sdk

# Test with latest RN
npx react-native init TestApp
cd TestApp && npm install @efilli/react-native-sdk
```

## Troubleshooting

### Common Issues

#### 1. **SDK Not Initializing**
```typescript
// Check initialization status
const isReady = await EfilliSDK.isReady();
console.log('SDK Ready:', isReady);

// Verify parameters
await EfilliSDK.initialize({
  endpointUrl: 'https://valid-url.com',  // Must be valid URL
  language: 'en-US'                      // Must be non-empty
});
```

#### 2. **WebView Not Loading**
- Verify internet connection
- Check URL accessibility in browser
- Ensure URL uses HTTPS
- Check for CORS issues

#### 3. **Consent Data Not Saving**
- **iOS**: Check UserDefaults permissions
- **Android**: Verify SharedPreferences access
- Test with `getStoredConsent()` after setting

#### 4. **JavaScript Bridge Not Working**
- Verify your HTML includes the bridge functions
- Check console for JavaScript errors
- Ensure message format matches exactly

#### 5. **Build Issues**
- **iOS**: Run `pod install` after installation
- **Android**: Clean build with `./gradlew clean`
- Verify React Native version compatibility (0.64.0+ required)
- Check React version compatibility (16.8.0+ required)

#### 6. **Package Installation Issues**
- **GitHub Packages Auth**: Ensure `.npmrc` has valid GitHub token with `read:packages` scope
- **Registry Configuration**: Verify `@efilli:registry=https://npm.pkg.github.com/` is set
- **Network Issues**: Check internet connection and GitHub Packages status
- **Version Conflicts**: Use `npm ls @efilli/react-native-sdk` to check version

#### 7. **TypeScript Type Errors**
- **Missing Types**: Ensure `lib/**/*.d.ts` files are included in package
- **Module Resolution**: Check `tsconfig.json` has proper `moduleResolution`
- **Type Imports**: Import types correctly: `import { EfilliSDK, ConsentResult } from '@efilli/react-native-sdk'`

#### 8. **Protection Mechanism Issues**
- **Minified Code**: If you see minified code in `dist/index.js`, that's expected (protection)
- **ProGuard Errors**: Check Android Gradle configuration includes ProGuard rules
- **iOS Build Errors**: Ensure Xcode optimization settings don't conflict with project settings

#### 9. **CI/CD Build Failures**
- **Compilation Errors**: Run `npm run compile` locally to check TypeScript errors
- **Linting Errors**: Run `npm run lint` locally to check ESLint issues
- **Package Structure**: Run `npm pack --dry-run` to verify package contents
- **Node Version**: Ensure Node.js 16.0+ is used in CI environment

### Debug Logging

Enable verbose logging:

```typescript
// In your app
import { EfilliSDK } from '@efilli/react-native-sdk';

// Monitor all SDK operations
const originalConsoleLog = console.log;
console.log = (...args) => {
  if (args[0]?.includes?.('Efilli') || args[0]?.includes?.('📢')) {
    originalConsoleLog('🔍 SDK DEBUG:', ...args);
  }
  originalConsoleLog(...args);
};
```

## Migration Guide

### From Version 0.x to 1.0

If upgrading from a previous version:

1. **Update Import Statements**:
   ```typescript
   // Old
   import EfilliSDK from '@efilli/react-native-sdk';
   
   // New
   import { EfilliSDK, EfilliNetwork } from '@efilli/react-native-sdk';
   ```

2. **Update Method Calls**:
   ```typescript
   // Old
   EfilliSDK.showConsentForm();
   
   // New
   await EfilliSDK.showConsentForm();
   ```

3. **Check Error Handling**:
   ```typescript
   // New error types available
   import { ErrorType, getErrorTypeMessage } from '@efilli/react-native-sdk';
   ```

## Contributing

> ⚠️ **Note**: This SDK is proprietary software. Contributions are limited to authorized developers only.

### For Authorized Contributors

If you're an authorized contributor (Efilli team member or approved partner):

1. **Clone** the repository with proper credentials
2. **Create** a feature branch: `git checkout -b feature/amazing-feature`
3. **Follow** the code style and conventions
4. **Test** thoroughly on both iOS and Android
5. **Commit** your changes: `git commit -m 'Add amazing feature'`
6. **Push** to the branch: `git push origin feature/amazing-feature`
7. **Open** a Pull Request for review

### Development Setup

```bash
# Clone the repository (requires access)
git clone https://github.com/efilli/react-native-sdk.git
cd react-native-sdk

# Install dependencies
npm install

# Compile TypeScript
npm run compile

# Run linting
npm run lint

# Build all (JS + Android + iOS)
npm run build

# Build JavaScript only
npm run build:js

# Build Android release
npm run build:android

# Build iOS frameworks
npm run build:ios
```

### Development Workflow

```bash
# 1. Make changes to TypeScript source
# Edit files in src/

# 2. Compile TypeScript
npm run compile

# 3. Run linting
npm run lint

# 4. Test changes
# Run in example app or test project

# 5. Build for distribution
npm run build

# 6. Verify package contents
npm pack --dry-run
```

### Code Style

- **TypeScript**: Strict mode enabled
- **Linting**: ESLint 8.57.1 with default rules
- **Formatting**: 2-space indentation, single quotes
- **Comments**: JSDoc for public APIs
- **Naming**: camelCase for variables, PascalCase for types/classes

### Testing Requirements

- Test on both iOS and Android
- Verify WebView communication
- Check storage persistence
- Test error scenarios
- Validate network operations
- Ensure backward compatibility

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types**: feat, fix, docs, style, refactor, test, chore  
**Scope**: ios, android, js, types, docs, ci, build  
**Examples**:
- `feat(android): add ProGuard obfuscation`
- `fix(ios): full-screen WebView layout`
- `docs(readme): update changelog for v1.1.0`

### Pull Request Guidelines

- Clear description of changes
- Reference related issues
- Include test results
- Update documentation if needed
- Maintain backward compatibility
- No breaking changes without approval

### For External Users

If you're not an authorized contributor but want to suggest improvements:

- **Bug Reports**: Open an issue with detailed reproduction steps
- **Feature Requests**: Describe use case and expected behavior
- **Questions**: Use GitHub Discussions or email support
- **Security Issues**: Email info@efilli.com directly (do not open public issues)

## License

This SDK is **proprietary software** licensed under the **Efilli Proprietary License Agreement**.

### License Summary

- ✅ **Allowed**: Integrate into your apps, use for consent management, distribute as part of compiled apps
- ❌ **Prohibited**: Modify, reverse engineer, redistribute, create competing products, extract source code
- 🔒 **Protected**: Source code, implementation details, and algorithms are confidential
- 📄 **Full Terms**: See the [LICENSE](LICENSE) file for complete legal terms

### Commercial & Enterprise Licensing

For commercial use, enterprise licensing, or custom terms:
- **Email**: info@efilli.com
- **Include**: Company name, use case, expected volume

### Consequences of Violation

Unauthorized use, modification, or distribution may result in:
- Immediate license termination
- Legal action and damages
- Cease and desist orders

## Support

- **GitHub Issues**: [https://github.com/efilli/react-native-sdk/issues](https://github.com/efilli/react-native-sdk/issues)
- **Email Support**: [info@efilli.com](mailto:info@efilli.com)
- **Documentation**: [GitHub Repository](https://github.com/efilli/react-native-sdk)

## Changelog

### v1.2.0 (Current)

> **Release Date**: November 25, 2025  
> **Package Size**: ~49KB (compressed)  
> **Protection**: ProGuard + Terser + iOS Optimization

#### 🎉 New Features

**Android API 36 (Android 15) Support**
- ✅ Full compatibility with Android 15 (API 36)
- ✅ Edge-to-edge display support for API 30+
- ✅ Window insets handling for system bars (status bar, navigation bar)
- ✅ Prevents WebView content from being hidden behind system bars
- ✅ Smooth transitions with host app compatibility

**Hybrid Window Background System**
- ✅ Intelligent window background matching with host app
- ✅ Uses host app's background when available (best UX)
- ✅ Fallback to transparent for smooth transitions
- ✅ Final fallback to white to prevent black screen issues
- ✅ Works seamlessly with both light and dark themed apps
- ✅ Eliminates color flash during Activity transitions

#### 🐛 Bug Fixes

**Black Screen Issue Resolution**
- ✅ Fixed black screen appearing during Activity transitions
- ✅ Resolved edge-to-edge mismatch with React Native apps
- ✅ Fixed system bars overlapping WebView content on API 36
- ✅ Improved transition animations between host app and SDK

**React Native App Compatibility**
- ✅ Enhanced compatibility with React Native 0.72+ apps using edge-to-edge
- ✅ Smooth transitions from React Native MainActivity to SDK Activity
- ✅ Proper window background handling for all React Native versions

#### 🔧 Technical Improvements

**Dependency Updates**
- ✅ Updated `androidx.appcompat:appcompat` from 1.6.1 to 1.7.0
- ✅ Updated `androidx.core:core-ktx` from 1.12.0 to 1.13.0
- ✅ All dependencies use `implementation` scope (works with or without host app dependencies)
- ✅ Backward compatible - no breaking changes

**Code Quality**
- ✅ Cleaned up code comments and log messages
- ✅ Removed emoji characters from production code
- ✅ Standardized comment style for better readability
- ✅ Improved code documentation

#### 📱 Platform-Specific Enhancements

**Android**
- ✅ Window insets handling for proper system bar padding
- ✅ Edge-to-edge support with `WindowCompat.setDecorFitsSystemWindows()`
- ✅ Host activity reference management for background access
- ✅ Improved Activity lifecycle management

**iOS**
- ✅ No changes (already compatible with latest iOS versions)

**JavaScript**
- ✅ No breaking changes
- ✅ Maintained backward compatibility

#### 🔒 Security & Protection

- ✅ All security measures from v1.1.0 maintained
- ✅ ProGuard obfuscation still active
- ✅ Terser minification still active
- ✅ Source code protection maintained

#### 📦 Package Distribution

**What's Included**
- ✅ All features from v1.1.0
- ✅ API 36 compatibility fixes
- ✅ Hybrid window background system
- ✅ Updated Android dependencies

**Package Size**
- **Compressed tarball**: ~49KB (slight increase due to new code)
- **JavaScript bundle**: ~14KB (unchanged)
- **Android native files**: ~35KB (includes new API 36 code)

#### 🧪 Testing & Compatibility

**Tested On**
- ✅ Android API 21-36 (Android 5.0 - Android 15)
- ✅ React Native 0.64.0 - 0.74+
- ✅ React 16.8.0 - 19.0
- ✅ Light and dark themed host apps
- ✅ Edge-to-edge enabled React Native apps

**Compatibility**
- ✅ Fully backward compatible with v1.1.0
- ✅ No breaking changes
- ✅ Drop-in replacement

---

### v1.1.0 (Previous)

> **Release Date**: November 19, 2025  
> **Package Size**: ~44KB (compressed)  
> **Protection**: ProGuard + Terser + iOS Optimization

#### 🎉 New Features

**UUID Caching System**
- ✅ Added `getEflUuid()` method to retrieve user UUID from WebView localStorage
- ✅ Intelligent caching with native storage (UserDefaults/SharedPreferences)
- ✅ Automatic caching when user makes consent choices
- ✅ Auto-caching on consent form page load (1-second delay)
- ✅ Cache persists across app sessions
- ✅ Cache cleared when calling `clearAllData()`

**iOS WebView Full-Screen Fix**
- ✅ Consent WebView now covers entire screen including status bar
- ✅ Prevents bottom navigation bar from appearing in front of WebView
- ✅ Ensures consistent full-screen experience like Android
- ✅ Uses `view.topAnchor` instead of `view.safeAreaLayoutGuide.topAnchor`

#### 🐛 Bug Fixes

**Android Back Button Protection**
- ✅ Fixed critical issue where back button/gesture could close consent screen
- ✅ Implemented dual-layer back button blocking:
  - Modern `OnBackPressedCallback` for Android 13+ (recommended)
  - Legacy `onBackPressed()` override for older versions
- ✅ Changed `EfilliConsentActivity` to extend `AppCompatActivity` for better compatibility
- ✅ Prevents accidental dismissal - consent screen now only closes via consent buttons
- ✅ Eliminates app stalls caused by improper consent screen dismissal
- ✅ Works on all Android versions (API 21+)

#### 🔒 Security & Protection

**Dependency Security Fixes**
- ✅ Updated ESLint from 7.32.0 to 8.57.1
- ✅ Fixed `js-yaml` vulnerability: CVE-2025-64718 (prototype pollution)
  - Upgraded from 3.14.1 to 4.1.1 via `overrides`
- ✅ Fixed `brace-expansion` vulnerability: CWE-400 (ReDoS)
  - Upgraded from 1.1.11 to 4.0.1 via `overrides`
- ✅ **Zero vulnerabilities** reported by npm audit

**SDK Protection Mechanisms**
- 🔒 **Proprietary License**: Changed from MIT to custom license with usage restrictions
- 🔒 **JavaScript Minification**: Terser-based minification (~14KB bundle)
  - Variable mangling with reserved CommonJS keywords
  - Dead code elimination
  - Comment stripping
  - No source maps for security
- 🔒 **Android ProGuard**: Comprehensive obfuscation rules
  - Class and method name obfuscation
  - Public API preservation
  - React Native bridge compatibility
- 🔒 **iOS Optimization**: Whole-module optimization with symbol stripping
- 🔒 **Source Protection**: TypeScript source excluded from distributed package
- 🔒 **Package Contents**: Only minified bundle, type definitions, and native binaries

#### 🧪 Quality Assurance & CI/CD

**Automated Testing**
- ✅ CI tests run on every push to main/develop branches
- ✅ Pre-publish verification in release workflow
- ✅ TypeScript compilation checks
- ✅ Linting with ESLint 8.57.1
- ✅ Package structure validation
- ✅ Build artifact verification

**GitHub Actions Workflows**
- 🤖 **ci.yml**: Runs on every push (compile + lint + test)
- 🤖 **publish.yml**: Runs on GitHub releases (test + build + publish)
- 🤖 Build verification ensures protection mechanisms are applied
- 🤖 Prevents broken releases with comprehensive pre-publish checks

#### 📱 Compatibility Improvements

**Broader React/RN Support**
- ✅ React peer dependency: `>=16.8.0` (was `>=18.0.0`)
  - Now supports React 16.8 (Hooks) through React 19
  - 3x broader compatibility (~85% vs ~28% market reach)
- ✅ React Native peer dependency: `>=0.64.0` (was `>=0.72.0`)
  - Now supports 3+ years of RN versions (2021-2024)
  - Covers RN 0.64 through 0.74+
- ✅ No breaking changes to existing implementations
- ✅ Backward compatible with all existing apps

**Why This Matters**
- 📊 Reaches ~85% of React Native projects (vs ~28% before)
- 📊 Supports legacy projects without forcing upgrades
- 📊 Minimal API usage ensures long-term stability
- 📊 No React-specific features (hooks, components) used in SDK

#### 🛠️ Platform-Specific Improvements

**iOS**
- ✅ Full-screen WebView layout (covers status bar)
- ✅ Dismissal protection via `isModalInPresentation = true`
- ✅ Proactive UUID caching after consent submission
- ✅ Whole-module optimization for release builds
- ✅ Debug symbol stripping

**Android**
- ✅ Modern back handling with `OnBackPressedCallback`
- ✅ Backward-compatible back button blocking
- ✅ `AppCompatActivity` for modern Android features
- ✅ Proactive UUID caching after consent submission
- ✅ ProGuard obfuscation for release builds

**JavaScript**
- ✅ Terser minification (14KB from 50KB source)
- ✅ React Native Metro compatibility maintained
- ✅ TypeScript definitions preserved
- ✅ CommonJS module format

#### 📦 Package Distribution

**What's Included**
- ✅ Minified JavaScript bundle (`dist/index.js`)
- ✅ TypeScript type definitions (`lib/**/*.d.ts`)
- ✅ Android native files (ProGuard-obfuscated)
- ✅ iOS native files (optimized frameworks)
- ✅ LICENSE and README

**What's Excluded**
- ❌ TypeScript source files (`src/**/*.ts`, `src/**/*.tsx`)
- ❌ Build configuration (webpack.config.js, ProGuard rules)
- ❌ Development dependencies
- ❌ Source maps
- ❌ Test files

**Package Size**
- **Compressed tarball**: ~44KB
- **JavaScript bundle**: ~14KB (minified)
- **Type definitions**: ~2KB
- **Native binaries**: ~28KB combined

#### 🔧 Development Requirements

**Updated Dependencies**
- **Node.js**: 16.0+ (for development)
- **ESLint**: 8.57.1 (updated from 7.32.0)
- **TypeScript**: 5.8.3
- **Webpack**: 5.97.1 (with Terser plugin)
- **React** (dev): 19.0.0
- **React** (peer): >=16.8.0 (broadened from >=18.0.0)
- **React Native** (peer): >=0.64.0 (broadened from >=0.72.0)

**Build Tools**
- Webpack 5 with Terser minification
- Babel for transpilation
- TypeScript compiler for declarations
- ProGuard for Android obfuscation
- Xcode build settings for iOS optimization

### v1.0.0
- ✅ Initial release
- ✅ Full iOS and Android support
- ✅ TypeScript implementation
- ✅ WebView-based consent forms
- ✅ Comprehensive error handling
- ✅ Network monitoring and reporting
- ✅ Secure local storage
- ✅ Multi-language support

---

**© 2025 Efilli. All rights reserved.**
