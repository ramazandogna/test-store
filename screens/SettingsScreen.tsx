import { Info, LogOut, RotateCcw, Settings, Shield } from 'lucide-react-native';
import { Alert, Platform } from 'react-native';
import { EfilliSDK } from '../../services/efilliService';
import { useAuthStore } from '../../store/useAuthStore';
import { useConsentStore } from '../../store/useConsentStore';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  ScrollView,
  Text,
  View
} from '../components/ui';

interface SettingsScreenProps {
  onResetConsent: () => void;
  onLogout: () => void;
}

export function SettingsScreen({ onResetConsent, onLogout }: SettingsScreenProps) {
  const { logout } = useAuthStore();
  const consentStore = useConsentStore();

  const handleOpenPreferences = () => {
    Alert.alert('CMP Preferences', 'CMP Preferences dialog would open here in production');
  };

  const handleResetConsent = async () => {
    console.log('🔄 Reset consent button pressed');
    
    if (Platform.OS === 'web') {
      const confirmed = window.confirm('Are you sure you want to reset all consent preferences?');
      if (confirmed) {
        try {
          // Clear all Efilli data (consent + UUID)
          await EfilliSDK.clearAllData();
          consentStore.clearConsent();
          onResetConsent();
          window.alert('✅ Success! Consent preferences have been reset');
          console.log('✅ Consent cleared via Efilli SDK');
        } catch (error) {
          const errorMsg = error instanceof Error ? error.message : 'Unknown error';
          window.alert('❌ Error: ' + errorMsg);
          console.error('❌ Failed to clear consent:', errorMsg);
        }
      }
    } else {
      Alert.alert(
        'Reset Consent',
        'Are you sure you want to reset all consent preferences?',
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Reset', 
            style: 'destructive',
            onPress: async () => {
              try {
                // Clear all Efilli data (consent + UUID)
                await EfilliSDK.clearAllData();
                consentStore.clearConsent();
                onResetConsent();
                Alert.alert('Success', '✅ Consent preferences have been reset');
                console.log('✅ Consent cleared via Efilli SDK');
              } catch (error) {
                const errorMsg = error instanceof Error ? error.message : 'Unknown error';
                Alert.alert('Error', '❌ Failed to clear consent: ' + errorMsg);
                console.error('❌ Failed to clear consent:', errorMsg);
              }
            }
          },
        ]
      );
    }
  };

  const handleLogout = async () => {
    console.log('🔄 Logout button pressed');
    
    // Use platform-appropriate dialog
    let confirmed = false;
    
    if (Platform.OS === 'web') {
      confirmed = window.confirm('Are you sure you want to logout?');
    } else {
      Alert.alert(
        'Logout',
        'Are you sure you want to logout?',
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Logout', 
            style: 'destructive',
            onPress: async () => {
              await logout();
              onLogout();
            }
          },
        ]
      );
      return;
    }

    if (confirmed) {
      console.log('✅ User confirmed logout');
      await logout();
      onLogout();
    } else {
      console.log('❌ User cancelled logout');
    }
  };

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="bg-card border-b border-border px-6 py-4">
        <Text variant="h3">Settings</Text>
        <Text variant="muted" className="mt-1">App information & preferences</Text>
      </View>

      <ScrollView className="flex-1 p-4">
        {/* App Info */}
        <Card className="mb-4">
          <CardHeader>
            <View className="flex-row items-center">
              <Info size={20} color="#4b5563" />
              <Text variant="large" className="ml-3">App Information</Text>
            </View>
          </CardHeader>
          <CardContent className="gap-3">
            <View className="flex-row justify-between items-center py-2">
              <Text variant="muted">App Name</Text>
              <Text>Efilli Mobile CMP Demo</Text>
            </View>
            <View className="flex-row justify-between items-center py-2 border-t border-border">
              <Text variant="muted">App Version</Text>
              <Text>1.0.0</Text>
            </View>
            <View className="flex-row justify-between items-center py-2 border-t border-border">
              <Text variant="muted">CMP SDK Version</Text>
              <Text>2.3.1</Text>
            </View>
          </CardContent>
        </Card>

        {/* CMP Actions */}
        <Card className="mb-4">
          <CardHeader>
            <View className="flex-row items-center">
              <Shield size={20} color="#4b5563" />
              <Text variant="large" className="ml-3">Consent Management</Text>
            </View>
          </CardHeader>
          <CardContent className="gap-3">
            <Button
              variant="outline"
              onPress={handleOpenPreferences}
              className="w-full bg-primary/5"
            >
              <View className="flex-row items-center justify-between w-full px-2">
                <Text className="text-primary">Open CMP Preferences</Text>
                <Settings size={20} color="#6366f1" />
              </View>
            </Button>

            <Button
              variant="destructive"
              onPress={handleResetConsent}
              className="w-full"
            >
              <View className="flex-row items-center justify-between w-full px-2">
                <Text className="text-destructive-foreground">Reset Consent</Text>
                <RotateCcw size={20} color="white" />
              </View>
            </Button>
          </CardContent>
        </Card>

        {/* About */}
        <Card className="bg-primary/10 border-primary/20 mb-4">
          <CardContent className="py-6">
            <View className="items-center">
              <View className="w-16 h-16 bg-primary rounded-2xl items-center justify-center mb-3">
                <Shield size={32} color="white" />
              </View>
              <Text variant="large" className="mb-2">Efilli CMP</Text>
              <Text variant="muted" className="text-center leading-6">
                This demo app showcases the Efilli Consent Management Platform SDK integration.
                Test consent flows, event tracking, and privacy compliance features.
              </Text>
            </View>
          </CardContent>
        </Card>

        {/* Logout */}
        <Card className="mb-20 bg-destructive/10 border-destructive/20">
          <CardContent className="py-4">
            <Button onPress={handleLogout} className="bg-destructive w-full">
              <View className="flex-row items-center justify-center gap-3">
                <Text className="text-destructive-foreground font-semibold">Logout</Text>
                <LogOut size={20} color="white" />
              </View>
            </Button>
          </CardContent>
        </Card>
      </ScrollView>
    </View>
  );
}
