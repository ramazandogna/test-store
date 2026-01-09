import { Lock, Mail } from 'lucide-react-native';
import { useState } from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  KeyboardAvoidingView,
  Text,
  View
} from '../components/ui';

interface LoginScreenProps {
  onLogin: (email: string, password: string) => Promise<void>;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');
  const [loading, setLoading] = useState(false);
  const { error: authError } = useAuthStore();

  // Use auth store error or local validation error
  const error = authError || localError;

  const handleSubmit = async () => {
    // Validation
    if (!email.trim() || !password.trim()) {
      setLocalError('Email and password are required');
      return;
    }
    
    if (!email.includes('@')) {
      setLocalError('Please enter a valid email');
      return;
    }
    
    setLocalError('');
    setLoading(true);
    
    try {
      await onLogin(email, password);
    } catch (err: any) {
      // Error is already set in useAuthStore, just stop loading
      console.log('Login error caught in LoginScreen');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView className="flex-1 bg-blue-50">
      <View className="flex-1 justify-center px-6">
        {/* Logo */}
        <View className="items-center mb-8">
          <View className="w-20 h-20 bg-primary rounded-2xl items-center justify-center mb-4">
            <Lock size={40} color="white" />
          </View>
          <Text variant="h3" className="mb-2">Efilli Mobile CMP</Text>
          <Text variant="muted">Demo Application</Text>
        </View>

        {/* Login Form */}
        <Card className="rounded-3xl shadow-lg">
          <CardHeader>
            <CardTitle>
              <Text variant="h4">Sign In</Text>
            </CardTitle>
          </CardHeader>
          
          <CardContent className="gap-4">
            {/* Error Message */}
            {error ? (
              <View className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                <Text className="text-destructive text-sm">{error}</Text>
              </View>
            ) : null}
            
            {/* Email Input */}
            <View>
              <Text variant="small" className="mb-2 text-foreground">Email</Text>
              <View className="flex-row items-center border border-input rounded-xl px-4 py-3">
                <Mail size={20} color="#9ca3af" />
                <Input
                  value={email}
                  onChangeText={setEmail}
                  placeholder="demo@efilli.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  className="flex-1 ml-3 border-0"
                />
              </View>
            </View>

            {/* Password Input */}
            <View>
              <Text variant="small" className="mb-2 text-foreground">Password</Text>
              <View className="flex-row items-center border border-input rounded-xl px-4 py-3">
                <Lock size={20} color="#9ca3af" />
                <Input
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter password"
                  secureTextEntry
                  className="flex-1 ml-3 border-0"
                />
              </View>
            </View>
          </CardContent>

          <CardFooter>
            {/* Login Button */}
            <Button 
              onPress={handleSubmit} 
              className="w-full mb-3"
              disabled={loading}
            >
              <Text>{loading ? 'Logging in...' : 'Login with Custom Credentials'}</Text>
            </Button>

            {/* Divider */}
            <View className="flex-row items-center my-2 w-full">
              <View className="flex-1 h-px bg-border" />
              <Text variant="small" className="text-muted-foreground px-3">or</Text>
              <View className="flex-1 h-px bg-border" />
            </View>

            {/* Quick Login Button */}
            <Button 
              onPress={() => onLogin('demo@efilli.com', 'Efilli35')} 
              className="w-full bg-secondary mt-2"
              disabled={loading}
            >
              <Text className="text-secondary-foreground">Quick Login (Demo User)</Text>
            </Button>
          </CardFooter>
        </Card>

        {/* Footer */}
        <Text variant="muted" className="text-center mt-6">
          Demo app for testing purposes
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}
