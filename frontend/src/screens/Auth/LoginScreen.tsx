import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Animated,
  StyleSheet,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Screen } from '../../components/common/Screen';
import { Card } from '../../components/common/Card';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Typography } from '../../components/common/Typography';
import { useAuth } from '../../context/AuthContext';
import apiClient from '../../api/client';
import { BRAND, colors, spacing } from '../../theme';

interface LoginScreenProps {
  navigation: any;
}

export default function LoginScreen({ navigation }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const { login } = useAuth();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const validate = () => {
    let isValid = true;
    setEmailError('');
    setPasswordError('');

    if (!email.trim() || !email.includes('@')) {
      setEmailError('Geçerli bir email adresi giriniz.');
      isValid = false;
    }
    if (!password) {
      setPasswordError('Şifrenizi giriniz.');
      isValid = false;
    }
    return isValid;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setLoading(true);

    try {
      const response = await apiClient.post('/auth/login/', { email, password });

      if (!response.data || !response.data.access) {
        throw new Error('Sunucudan geçersiz yanıt alındı.');
      }

      const { access } = response.data;
      const user = {
        id: response.data.user?.id || 0,
        username: response.data.user?.username || email,
        email: response.data.user?.email || email,
      };
      await login(access, user);
    } catch (error: any) {
      let message = 'Bağlantı hatası, lütfen tekrar deneyin.';
      if (error instanceof Error) {
        message = error.message;
      }
      if (error.response?.data?.detail) {
        message = error.response.data.detail;
      } else if (error.response?.status === 401) {
        message = 'E-posta veya şifre hatalı.';
      }
      Alert.alert('Giriş Başarısız', message);
    } finally {
      if (loading) setLoading(false);
    }
  };

  return (
    <Screen safeArea scrollable contentContainerStyle={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <Animated.View
          style={[
            styles.content,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <View style={styles.header}>
            <View style={styles.logoCircle}>
              <MaterialCommunityIcons name="owl" size={48} color={colors.primary} />
            </View>
            <Typography variant="h1" align="center" style={styles.brand}>
              {BRAND}
            </Typography>
            <Typography variant="subtitle" align="center">
              Tekrardan hoş geldin!
            </Typography>
          </View>

          <Card style={styles.card}>
            <Input
              label="Email Adresi"
              placeholder="isim@ornek.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              error={emailError}
            />

            <Input
              label="Şifre"
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              isPassword
              error={passwordError}
            />

            <Button
              label="Giriş Yap"
              onPress={handleLogin}
              isLoading={loading}
              style={styles.loginButton}
            />
          </Card>

          <View style={styles.footer}>
            <Typography variant="body" color={colors.textSecondary}>
              Hesabın yok mu?{' '}
            </Typography>
            <Typography
              variant="button"
              color={colors.primary}
              onPress={() => navigation.navigate('Register')}
            >
              Kayıt Ol
            </Typography>
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: spacing.xl,
    justifyContent: 'center',
  },
  keyboardView: {
    flex: 1,
    justifyContent: 'center',
  },
  content: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  brand: {
    marginBottom: spacing.xs,
  },
  card: {
    padding: spacing.xl,
  },
  loginButton: {
    marginTop: spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.xl,
  },
});