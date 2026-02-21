import React, { useState } from 'react';
import {
  View,
  Alert,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Screen } from '../../components/common/Screen';
import { Card } from '../../components/common/Card';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Typography } from '../../components/common/Typography';
import { roomsApi } from '../../api/rooms';
import { RoomCategory } from '../../types';
import { BRAND, colors, borderRadius, spacing } from '../../theme';

const categories: { key: RoomCategory; label: string }[] = [
  { key: 'YKS', label: '📝 YKS' },
  { key: 'Universite', label: '🎓 Üniversite' },
  { key: 'Yazilim', label: '💻 Yazılım' },
  { key: 'Ingilizce', label: '🇬🇧 İngilizce' },
  { key: 'ALES', label: '📊 ALES' },
  { key: 'KPSS', label: '📋 KPSS' },
];

export default function CreateRoomScreen({ navigation }: { navigation: any }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<RoomCategory | ''>('');
  const [maxParticipants, setMaxParticipants] = useState('5');

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    let isValid = true;
    const newErrors: { [key: string]: string } = {};

    if (!name.trim()) {
      newErrors.name = 'Oda adı gerekli';
      isValid = false;
    }
    if (!category) {
      newErrors.category = 'Kategori seçmelisiniz';
      isValid = false;
    }
    const max = parseInt(maxParticipants);
    if (!max || max < 2 || max > 50) {
      newErrors.maxParticipants = 'Kişi sayısı 2-50 arasında olmalıdır';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleCreate = async () => {
    if (!validate()) return;
    setLoading(true);

    try {
      await roomsApi.create({
        name: name.trim(),
        description: description.trim(),
        category: category as RoomCategory,
        max_users: parseInt(maxParticipants) || 5,
        is_active: true,
      });

      Alert.alert('Başarılı', 'Oda oluşturuldu! 🎉', [
        { text: 'Tamam', onPress: () => navigation.goBack() },
      ]);
    } catch (error: any) {
      let message = 'Oda oluşturulurken sorun oluştu.';
      if (error.response?.data?.detail) {
        message = error.response.data.detail;
      }
      Alert.alert('Hata', message);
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
        <View style={styles.header}>
          <Typography variant="h1">{BRAND}</Typography>
          <Typography variant="subtitle">Yeni Bir Oda Kur</Typography>
        </View>

        <Card style={styles.card}>
          <Input
            label="Oda Adı"
            placeholder="Örn: YKS Sayısal Kampı"
            value={name}
            onChangeText={setName}
            maxLength={50}
            error={errors.name}
          />

          <View style={styles.section}>
            <Typography variant="bodySmall" style={styles.label}>
              Kategori
            </Typography>
            <View style={styles.chipGrid}>
              {categories.map((item) => {
                const isActive = item.key === category;
                return (
                  <TouchableOpacity
                    key={item.key}
                    onPress={() => setCategory(item.key)}
                    activeOpacity={0.7}
                    style={[styles.chip, isActive && styles.chipActive]}
                  >
                    <Typography
                      variant="bodySmall"
                      color={isActive ? colors.surface : colors.textSecondary}
                      style={isActive ? styles.chipTextActive : undefined}
                    >
                      {item.label}
                    </Typography>
                  </TouchableOpacity>
                );
              })}
            </View>
            {errors.category && (
              <Typography variant="caption" color={colors.error} style={{ marginTop: spacing.xs }}>
                {errors.category}
              </Typography>
            )}
          </View>

          <Input
            label="Açıklama (Opsiyonel)"
            placeholder="Odanızın kurallarını veya hedefini yazın"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={3}
            style={styles.textArea}
          />

          <Input
            label="Kişi Sayısı (Maksimum 50)"
            placeholder="Örn: 5"
            value={maxParticipants}
            onChangeText={setMaxParticipants}
            keyboardType="numeric"
            error={errors.maxParticipants}
          />

          <Button
            label="Odayı Kur"
            onPress={handleCreate}
            isLoading={loading}
            style={styles.submitButton}
          />
        </Card>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: spacing.xl,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    marginBottom: spacing.xxl,
    alignItems: 'center',
  },
  card: {
    padding: spacing.xl,
  },
  section: {
    marginBottom: spacing.md,
  },
  label: {
    fontWeight: '500',
    marginBottom: spacing.xs,
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipTextActive: {
    fontWeight: '700',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
    paddingTop: spacing.sm,
  },
  submitButton: {
    marginTop: spacing.lg,
  },
});