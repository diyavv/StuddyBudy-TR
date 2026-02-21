import React, { useState, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Switch,
  Modal,
  Platform,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Screen } from '../../components/common/Screen';
import { Card } from '../../components/common/Card';
import { Typography } from '../../components/common/Typography';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Skeleton } from '../../components/common/Skeleton';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { BRAND, colors, borderRadius, spacing } from '../../theme';
import { usersApi, UserProfile } from '../../api/users';

const menuItems = [
  { icon: 'bell-outline', label: 'Bildirimler', subtitle: 'Sohbet ve mola uyarıları' },
  { icon: 'shield-check-outline', label: 'Gizlilik ve Güvenlik', subtitle: 'Şifre değiştir, hesabı yönet' },
  { icon: 'help-circle-outline', label: 'Yardım', subtitle: 'Sıkça sorulan sorular' },
] as const;

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ full_name: '', study_goal: '', study_field: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadProfile = async () => {
      try {
        const data = await usersApi.getProfile();
        if (isMounted) {
          setProfile(data);
          setEditForm({
            full_name: data.full_name || '',
            study_goal: data.study_goal || '',
            study_field: data.study_field || '',
          });
        }
      } catch (e) {
        if (isMounted) console.log('Error loading profile', e);
      } finally {
        if (isMounted) setLoadingProfile(false);
      }
    };

    loadProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      const updated = await usersApi.updateProfile(editForm);
      setProfile(updated);
      setIsEditing(false);
    } catch (e) {
      Alert.alert('Hata', 'Profil güncellenirken bir hata oluştu');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Çıkış Yap', 'Hesabınızdan çıkmak istiyor musunuz?', [
      { text: 'İptal', style: 'cancel' },
      { text: 'Çıkış Yap', onPress: logout, style: 'destructive' },
    ]);
  };

  const renderHeader = () => {
    if (loadingProfile && !profile) {
      return (
        <View style={styles.header}>
          <Skeleton width={100} height={100} circle />
          <Skeleton width="60%" height={28} style={{ marginTop: spacing.md, marginBottom: spacing.xs }} />
          <Skeleton width="40%" height={16} />
        </View>
      );
    }

    const initial = (profile?.full_name || user?.username || 'U')[0].toUpperCase();

    return (
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Typography variant="h1" color={colors.primary}>{initial}</Typography>
        </View>

        <Typography variant="h2" style={styles.username}>
          {profile?.full_name || user?.username || 'Kullanıcı'}
        </Typography>

        <Typography variant="body" color={colors.textSecondary}>
          {profile?.study_field || user?.email || '-'}
        </Typography>

        {profile?.study_goal ? (
          <View style={styles.goalBadge}>
            <MaterialCommunityIcons name="target" size={16} color={colors.primary} />
            <Typography variant="bodySmall" color={colors.primary} style={styles.goalText}>
              {profile.study_goal}
            </Typography>
          </View>
        ) : null}

        <Button
          label="Profili Düzenle"
          variant="outline"
          onPress={() => setIsEditing(true)}
          style={styles.editButton}
        />
      </View>
    );
  };

  return (
    <Screen safeArea scrollable contentContainerStyle={styles.container}>
      {renderHeader()}

      <View style={styles.content}>

        <View style={styles.menuGroup}>
          <View style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <MaterialCommunityIcons name="theme-light-dark" size={24} color={colors.textPrimary} />
            </View>
            <View style={styles.menuContent}>
              <Typography variant="body" style={{ fontWeight: '500' }}>Karanlık Mod</Typography>
              <Typography variant="caption" color={colors.textSecondary}>
                {isDark ? 'Açık' : 'Kapalı'}
              </Typography>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primarySoft }}
              thumbColor={isDark ? colors.primary : colors.surface}
            />
          </View>

          {menuItems.map((item, index) => (
            <TouchableOpacity key={index} activeOpacity={0.7} style={styles.menuItem}>
              <View style={styles.menuIconContainer}>
                <MaterialCommunityIcons name={item.icon} size={24} color={colors.textPrimary} />
              </View>
              <View style={styles.menuContent}>
                <Typography variant="body" style={{ fontWeight: '500' }}>{item.label}</Typography>
                <Typography variant="caption" color={colors.textSecondary}>{item.subtitle}</Typography>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={24} color={colors.border} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.logoutRow} onPress={handleLogout} activeOpacity={0.7}>
          <MaterialCommunityIcons name="logout" size={24} color={colors.error} />
          <Typography variant="body" color={colors.error} style={{ fontWeight: '600' }}>
            Çıkış Yap
          </Typography>
        </TouchableOpacity>

        <Typography variant="caption" align="center" style={styles.version}>
          {BRAND} v2.0.0
        </Typography>
      </View>

      {/* Edit Profile Soft Bottom Sheet Style Modal */}
      <Modal visible={isEditing} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalDragHandle} />

            <View style={styles.modalHeader}>
              <Typography variant="h3">Profili Düzenle</Typography>
              <TouchableOpacity onPress={() => setIsEditing(false)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <MaterialCommunityIcons name="close" size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <Input
              label="Ad Soyad"
              placeholder="Örn: Ahmet Yılmaz"
              value={editForm.full_name}
              onChangeText={(v) => setEditForm(prev => ({ ...prev, full_name: v }))}
            />

            <Input
              label="Odak Hedefi"
              placeholder="Örn: YKS Sayısal İlk 10.000"
              value={editForm.study_goal}
              onChangeText={(v) => setEditForm(prev => ({ ...prev, study_goal: v }))}
            />

            <Input
              label="Alan / Departman"
              placeholder="Örn: Sayısal, Yazılım..."
              value={editForm.study_field}
              onChangeText={(v) => setEditForm(prev => ({ ...prev, study_field: v }))}
            />

            <Button
              label="Kaydet"
              onPress={handleSaveProfile}
              isLoading={saving}
              style={styles.saveButton}
            />
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.background,
  },
  header: {
    alignItems: 'center',
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.surface,
  },
  content: {
    padding: spacing.xl,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  username: {
    marginBottom: 4,
  },
  goalBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  goalText: {
    fontWeight: '500',
  },
  editButton: {
    marginTop: spacing.xl,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.sm,
    minHeight: 40,
    borderRadius: borderRadius.full,
  },
  menuGroup: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.xxl,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  menuContent: {
    flex: 1,
  },
  logoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    gap: spacing.sm,
  },
  version: {
    marginTop: spacing.xxl,
    color: colors.border,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: borderRadius.xxl,
    borderTopRightRadius: borderRadius.xxl,
    padding: spacing.xl,
    paddingBottom: Platform.OS === 'ios' ? 40 : spacing.xl,
  },
  modalDragHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    alignSelf: 'center',
    marginBottom: spacing.xl,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  saveButton: {
    marginTop: spacing.xl,
  },
});