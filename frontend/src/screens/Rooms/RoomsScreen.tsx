import React, { useState, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  RefreshControl,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Screen } from '../../components/common/Screen';
import { Card } from '../../components/common/Card';
import { Typography } from '../../components/common/Typography';
import { Skeleton } from '../../components/common/Skeleton';
import { EmptyState } from '../../components/common/EmptyState';
import { roomsApi } from '../../api/rooms';
import { Room } from '../../types';
import { colors, borderRadius, spacing } from '../../theme';

const categories = [
  { key: 'all', label: 'Tümü' },
  { key: 'YKS', label: 'YKS' },
  { key: 'Universite', label: 'Üniversite' },
  { key: 'Yazilim', label: 'Yazılım' },
  { key: 'Ingilizce', label: 'İngilizce' },
  { key: 'ALES', label: 'ALES' },
  { key: 'KPSS', label: 'KPSS' },
];

export default function RoomsScreen({ navigation }: { navigation: any }) {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Define loadRooms outside useEffect so it can be called by onRefresh and useEffect
  const loadRooms = async (isMounted: React.MutableRefObject<boolean>) => {
    try {
      const response = await roomsApi.getAll();
      if (isMounted.current) {
        setRooms(response.data || []); // Added || [] fallback
      }
    } catch (error) {
      if (isMounted.current) console.log('Error loading rooms:', error); // Changed error message
    } finally {
      if (isMounted.current) {
        setLoading(false);
        setRefreshing(false); // Ensure refreshing is also set to false
      }
    }
  };

  useEffect(() => {
    const isMounted = { current: true }; // Use a ref for isMounted

    setLoading(true); // Set loading true when component mounts or refreshes
    loadRooms(isMounted);

    return () => {
      isMounted.current = false;
    };
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    // When refreshing, we don't need a new isMounted ref, as the component is still mounted.
    // We can pass a dummy ref or rely on the component being mounted.
    // For simplicity and to match the pattern, we'll pass a temporary ref.
    const isMountedForRefresh = { current: true };
    loadRooms(isMountedForRefresh);
  };

  const filteredRooms = selectedCategory === 'all'
    ? rooms
    : rooms.filter(r => r.category === selectedCategory);

  const renderSkeleton = () => (
    <View style={styles.skeletonContainer}>
      {[1, 2, 3, 4, 5].map((key) => (
        <Card key={key} style={styles.chatCard}>
          <View style={styles.chatRow}>
            <Skeleton width={48} height={48} circle />
            <View style={styles.chatContent}>
              <View style={styles.chatHeader}>
                <Skeleton width={120} height={20} />
                <Skeleton width={40} height={16} />
              </View>
              <Skeleton width="80%" height={16} style={{ marginTop: spacing.xs }} />
            </View>
          </View>
        </Card>
      ))}
    </View>
  );

  const renderRoom = ({ item }: { item: Room }) => {
    const current = item.current_participants || 0;
    const max = item.max_users || 1;

    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => navigation.navigate('RoomDetail', { roomId: item.id })}
      >
        <Card style={styles.chatCard}>
          <View style={styles.chatRow}>
            <View style={styles.avatar}>
              <Typography variant="h3" color={colors.primary}>
                {item.name.charAt(0).toUpperCase()}
              </Typography>
            </View>

            <View style={styles.chatContent}>
              <View style={styles.chatHeader}>
                <Typography variant="body" style={styles.roomName} numberOfLines={1}>
                  {item.name}
                </Typography>
                <Typography variant="caption" color={colors.textSecondary}>
                  {current}/{max} üye
                </Typography>
              </View>

              <Typography variant="bodySmall" color={colors.textSecondary} numberOfLines={1}>
                {item.description || "Sohbete başlamak için dokunun!"}
              </Typography>
            </View>
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  return (
    <Screen safeArea style={styles.container}>
      {/* Header section */}
      <View style={styles.header}>
        <Typography variant="h1">Sohbetler</Typography>
      </View>

      {/* Categories */}
      <View style={styles.categorySection}>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
          renderItem={({ item }) => {
            const isActive = selectedCategory === item.key;
            return (
              <TouchableOpacity
                onPress={() => setSelectedCategory(item.key)}
                activeOpacity={0.7}
              >
                <View style={[styles.categoryChip, isActive && styles.categoryChipActive]}>
                  <Typography variant="bodySmall" color={isActive ? colors.primary : colors.textSecondary} style={isActive ? styles.categoryTextActive : undefined}>
                    {item.label}
                  </Typography>
                </View>
              </TouchableOpacity>
            );
          }}
          keyExtractor={(item) => item.key}
        />
      </View>

      {/* Main Content */}
      {loading ? (
        renderSkeleton()
      ) : (
        <FlatList
          data={filteredRooms}
          renderItem={renderRoom}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.roomList}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[colors.primary]}
              tintColor={colors.primary}
            />
          }
          ListEmptyComponent={
            <EmptyState
              icon={<MaterialCommunityIcons name="chat-outline" size={64} color={colors.border} />}
              title="Henüz Sohbet Yok"
              description="Bu kategoride henüz aktif bir sohbet bulunmuyor. Yeni bir sohbet başlatarak ilk sen merhaba de!"
            />
          }
        />
      )}

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CreateRoom')}
        activeOpacity={0.8}
      >
        <MaterialCommunityIcons name="pencil-plus-outline" size={28} color={colors.surface} />
      </TouchableOpacity>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  categorySection: {
    paddingVertical: spacing.md,
  },
  categoryList: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  categoryChip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryChipActive: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primarySoft,
  },
  categoryTextActive: {
    fontWeight: '600',
  },
  skeletonContainer: {
    padding: spacing.lg,
  },
  roomList: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 100,
  },
  chatCard: {
    marginBottom: spacing.md,
    padding: spacing.md,
  },
  chatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatContent: {
    flex: 1,
    justifyContent: 'center',
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  roomName: {
    flex: 1,
    fontWeight: '600',
    marginRight: spacing.sm,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
});