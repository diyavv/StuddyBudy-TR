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

interface RegisterScreenProps {
  navigation: any;
}

export default function RegisterScreen({ navigation }: RegisterScreenProps) {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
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
    const newErrors: { [key: string]: string } = {};

    if (!username.trim() || username.length < 3) {
      newErrors.username = 'Kullanıcı adı en az 3 karakter olmalıdır.';
      isValid = false;
    }
    if (!email.trim() || !email.includes('@')) {
      newErrors.email = 'Geçerli bir email adresi giriniz.';
      isValid = false;
    }
    if (!password || password.length < 6) {
      newErrors.password = 'Şifre en az 6 karakter olmalıdır.';
      isValid = false;
    }
    if (password !== passwordConfirm) {
      newErrors.passwordConfirm = 'Şifreler eşleşmiyor.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    setLoading(true);

    try {
      const response = await apiClient.post('/auth/register/', {
        username,
        email,
        password,
      });

      // Kayıt başarılıysa otomatik giriş yap
      const loginResponse = await apiClient.post('/auth/login/', {
        email,
        password,
      });

      const { access } = loginResponse.data;
      const user = {
        id: loginResponse.data.user?.id || 0,
        username: loginResponse.data.user?.username || username,
        email: loginResponse.data.user?.email || email,
      };
      await login(access, user);
    } catch (error: any) {
      let message = 'Kayıt olurken bir hata oluştu.';
      if (error.response?.data?.email) {
        message = 'Bu email adresi zaten kullanımda.';
      } else if (error.response?.data?.username) {
        message = 'Bu kullanıcı adı zaten alınmış.';
      } else if (error.response?.data?.detail) {
        message = error.response.data.detail;
      }
      Alert.alert('Kayıt Başarısız', message);
    } finally {
      setLoading(false);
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
              <MaterialCommunityIcons name="account-plus" size={40} color={colors.primary} />
            </View>
            <Typography variant="h2" align="center" style={styles.brand}>
              Aramıza Katıl
            </Typography>
            <Typography variant="body" align="center" color={colors.textSecondary}>
              Birlikte çalış, birlikte başar
            </Typography>
          </View>

          <Card style={styles.card}>
            <Input
              label="Kullanıcı Adı"
              placeholder="örn: caliskan_ogrenci"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              error={errors.username}
            />

            <Input
              label="Email Adresi"
              placeholder="isim@ornek.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email}
            />

            <Input
              label="Şifre"
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              isPassword
              error={errors.password}
            />

            <Input
              label="Şifre (Tekrar)"
              placeholder="••••••••"
              value={passwordConfirm}
              onChangeText={setPasswordConfirm}
              isPassword
              error={errors.passwordConfirm}
            />

            <Button
              label="Kayıt Ol"
              onPress={handleRegister}
              isLoading={loading}
              style={styles.registerButton}
            />
          </Card>

          <View style={styles.footer}>
            <Typography variant="body" color={colors.textSecondary}>
              Zaten hesabın var mı?{' '}
            </Typography>
            <Typography
              variant="button"
              color={colors.primary}
              onPress={() => navigation.navigate('Login')}
            >
              Giriş Yap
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
    paddingVertical: spacing.xxl,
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
    width: 72,
    height: 72,
    borderRadius: 36,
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
  registerButton: {
    marginTop: spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.xl,
  },
});