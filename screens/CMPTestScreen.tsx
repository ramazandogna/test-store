import { Activity, Terminal, Zap } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import type { EventLog } from '../../App';
import { EfilliSDK } from '../../services/efilliService';
import { useConsentStore } from '../../store/useConsentStore';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  Pressable,
  ScrollView,
  Text,
  View
} from '../components/ui';

interface CMPTestScreenProps {
  consentStatus: 'allowed' | 'denied';
  onToggleConsent: () => void;
  onTriggerEvent: (type: 'firebase' | 'adjust' | 'meta') => void;
  eventLogs: EventLog[];
}

export function CMPTestScreen({
  consentStatus,
  onToggleConsent,
  onTriggerEvent,
  eventLogs
}: CMPTestScreenProps) {
  const [consent, setConsent] = useState<string>('');
  const consentStore = useConsentStore();

  // Load stored consent on mount
  useEffect(() => {
    const loadConsent = async () => {
      try {
        const stored = await EfilliSDK.getStoredConsent();
        if (stored) {
          const categories = stored.data
            ? Object.entries(stored.data)
              .filter(([, v]) => v)
              .map(([k]) => k)
              .join(', ')
            : 'None';
          setConsent(`Action: ${stored.action}\nCategories: ${categories}`);
        } else {
          setConsent('No consent data stored');
        }
      } catch (error) {
        console.error('Failed to load consent:', error);
        setConsent('Error loading consent');
      }
    };
    loadConsent();
  }, []);

  const getEventIcon = (type: string) => {
    const icons: Record<string, string> = {
      firebase: '🔥',
      adjust: '📊',
      meta: '🌐'
    };
    return icons[type] || '•';
  };

  const handleShowConsentForm = async () => {
    try {
      console.log('📋 Opening consent form from test screen...');
      const result = await EfilliSDK.showConsentForm();
      consentStore.setConsent(result);
      
      const categories = result.data
        ? Object.entries(result.data)
          .filter(([, v]) => v)
          .map(([k]) => k)
          .join(', ')
        : 'None';
      setConsent(`Action: ${result.action}\nCategories: ${categories}`);
    } catch (error) {
      console.error('❌ Failed to show consent form:', error);
    }
  };

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="bg-card border-b border-border px-6 py-4">
        <Text variant="h3">CMP Test Console</Text>
        <Text variant="muted" className="mt-1">Test consent management</Text>
      </View>

      <ScrollView className="flex-1 p-4">
        {/* Efilli SDK Status */}
        <Card className="mb-4">
          <CardHeader>
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Activity size={20} color="#4b5563" />
                <Text variant="large" className="ml-3">Efilli SDK Status</Text>
              </View>
              <Badge variant={consentStore.isInitialized ? 'default' : 'secondary'}>
                <Text className={consentStore.isInitialized ? 'text-primary-foreground' : 'text-secondary-foreground'}>
                  {consentStore.isInitialized ? 'Ready' : 'Loading'}
                </Text>
              </Badge>
            </View>
          </CardHeader>
          <CardContent className="gap-2">
            <Text variant="muted">Action: {consentStore.consentAction || 'None'}</Text>
            <Text variant="muted">
              Essential: {consentStore.consentData?.essential ? '✅' : '❌'}
            </Text>
            <Text variant="muted">
              Functional: {consentStore.consentData?.functional ? '✅' : '❌'}
            </Text>
            <Text variant="muted">
              Marketing: {consentStore.consentData?.marketing ? '✅' : '❌'}
            </Text>
            <Text variant="muted">
              Other: {consentStore.consentData?.other ? '✅' : '❌'}
            </Text>
            {consentStore.eflUuid && (
              <Text variant="muted" className="mt-2 text-xs">
                UUID: {consentStore.eflUuid}
              </Text>
            )}
          </CardContent>
        </Card>

        {/* Consent Status */}
        <Card className="mb-4">
          <CardHeader>
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Activity size={20} color="#4b5563" />
                <Text variant="large" className="ml-3">Consent Status</Text>
              </View>
              <Pressable onPress={onToggleConsent}>
                <Badge variant={consentStatus === 'allowed' ? 'default' : 'destructive'}>
                  <Text className={consentStatus === 'allowed' ? 'text-primary-foreground' : 'text-destructive-foreground'}>
                    {consentStatus === 'allowed' ? 'Allowed' : 'Denied'}
                  </Text>
                </Badge>
              </Pressable>
            </View>
          </CardHeader>
          <CardContent>
            <Text variant="muted">
              {consentStatus === 'allowed'
                ? 'Analytics and tracking events are currently allowed.'
                : 'Analytics and tracking events are currently blocked.'}
            </Text>
          </CardContent>
        </Card>

        {/* Consent Data Display */}
        {consent && (
          <Card className="mb-4 bg-primary/5 border-primary/20">
            <CardHeader>
              <Text variant="large">Current Consent Data</Text>
            </CardHeader>
            <CardContent>
              <Text className="text-xs text-primary font-mono">
                {consent}
              </Text>
            </CardContent>
          </Card>
        )}

        {/* Trigger Events */}
        <Card className="mb-4">
          <CardHeader>
            <View className="flex-row items-center">
              <Zap size={20} color="#4b5563" />
              <Text variant="large" className="ml-3">Consent Form & Events</Text>
            </View>
          </CardHeader>
          <CardContent className="gap-3">
            <Button
              variant="default"
              onPress={handleShowConsentForm}
              className="w-full"
            >
              <View className="flex-row items-center justify-between w-full px-2">
                <Text className="text-primary-foreground">Show Consent Form</Text>
                <Text>📋</Text>
              </View>
            </Button>

            <Button
              variant="outline"
              onPress={() => onTriggerEvent('firebase')}
              className="w-full bg-orange-50 border-orange-200"
            >
              <View className="flex-row items-center justify-between w-full px-2">
                <Text className="text-orange-900">Trigger Firebase Event</Text>
                <Text>🔥</Text>
              </View>
            </Button>

            <Button
              variant="outline"
              onPress={() => onTriggerEvent('adjust')}
              className="w-full bg-purple-50 border-purple-200"
            >
              <View className="flex-row items-center justify-between w-full px-2">
                <Text className="text-purple-900">Trigger Adjust Event</Text>
                <Text>📊</Text>
              </View>
            </Button>

            <Button
              variant="outline"
              onPress={() => onTriggerEvent('meta')}
              className="w-full bg-blue-50 border-blue-200"
            >
              <View className="flex-row items-center justify-between w-full px-2">
                <Text className="text-blue-900">Trigger Meta Event</Text>
                <Text>🌐</Text>
              </View>
            </Button>
          </CardContent>
        </Card>

        {/* Event Log Console */}
        <View className="bg-gray-900 rounded-2xl p-4 mb-20">
          <View className="flex-row items-center mb-3">
            <Terminal size={16} color="#4ade80" />
            <Text className="text-green-400 font-semibold ml-2">Event Log</Text>
          </View>

          {eventLogs.length === 0 ? (
            <Text className="text-gray-500">No events yet. Trigger an event to see logs.</Text>
          ) : (
            eventLogs.map((log) => (
              <View
                key={log.id}
                className={`p-2 rounded mb-2 ${
                  log.status === 'success' ? 'bg-green-900/30' : 'bg-red-900/30'
                }`}
              >
                <Text className={log.status === 'success' ? 'text-green-300 text-sm' : 'text-red-300 text-sm'}>
                  <Text className="text-gray-400">[{log.timestamp}]</Text>{' '}
                  {getEventIcon(log.type)} {log.message}
                </Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}
