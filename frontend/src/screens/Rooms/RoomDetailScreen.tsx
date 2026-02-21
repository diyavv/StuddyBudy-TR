import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Alert,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Screen } from '../../components/common/Screen';
import { Button } from '../../components/common/Button';
import { Typography } from '../../components/common/Typography';
import { Skeleton } from '../../components/common/Skeleton';
import { ChatBubble } from '../../components/common/ChatBubble';
import { ChatInput } from '../../components/common/ChatInput';
import { roomsApi } from '../../api/rooms';
import { Room } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { colors, borderRadius, spacing } from '../../theme';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: string;
  isSystem?: boolean;
}

interface RoomDetailScreenProps {
  route?: { params: { roomId: number } };
  navigation?: any;
}

export default function RoomDetailScreen({ route, navigation }: RoomDetailScreenProps) {
  const { roomId } = route!.params;
  const { user } = useAuth();
  const flatListRef = useRef<FlatList>(null);

  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [isJoined, setIsJoined] = useState(false); // In a real app, backend tells us if user is in room. Mocking logic assuming joined if host, else require join.

  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Sohbete hoş geldin!', isUser: false, timestamp: '09:00', isSystem: true },
    { id: '2', text: 'Bugün hangi konuya çalışıyoruz?', isUser: false, timestamp: '09:01' }
  ]);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadRoom = async () => {
      try {
        const response = await roomsApi.getById(roomId);
        if (isMounted) {
          setRoom(response.data);
          if (response.data.host?.id === user?.id) {
            setIsJoined(true);
          }
        }
      } catch (error) {
        if (isMounted) Alert.alert('Hata', 'Sohbet detayları yüklenemedi');
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadRoom();

    return () => {
      isMounted = false;
    };
  }, [roomId, user?.id]);

  const handleJoin = async () => {
    setJoining(true);
    try {
      await roomsApi.join(roomId);
      setIsJoined(true);
      setMessages(prev => [...prev, { id: Date.now().toString(), text: `${user?.username} katıldı.`, isUser: false, timestamp: '', isSystem: true }]);
    } catch (error: any) {
      Alert.alert('Hata', error.response?.data?.detail || 'Katılım başarısız');
    } finally {
      setJoining(false);
    }
  };

  const handleLeave = async () => {
    try {
      await roomsApi.leave(roomId);
      navigation.goBack();
    } catch (error) {
      Alert.alert('Hata', 'Ayrılma başarısız');
    }
  };

  const handleSend = (text: string) => {
    const newMessage = {
      id: Date.now().toString(),
      text,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMessage]);
    setIsSending(true);

    // Mock API response delay (Optimistic UI)
    setTimeout(() => {
      setIsSending(false);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        text: 'Harika, birlikte çalışabiliriz \uD83D\uDCAA',
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1500);
  };

  if (loading || !room) {
    return (
      <Screen safeArea style={styles.container}>
        <View style={styles.chatContainer}>
          <Skeleton width="60%" height={60} style={{ borderRadius: 16, margin: spacing.lg }} />
          <Skeleton width="60%" height={60} style={{ borderRadius: 16, margin: spacing.lg, alignSelf: 'flex-end' }} />
          <Skeleton width="40%" height={60} style={{ borderRadius: 16, margin: spacing.lg }} />
        </View>
      </Screen>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      <View style={styles.header}>
        <View style={styles.headerTitleWrap}>
          <Typography variant="h3" numberOfLines={1}>{room.name}</Typography>
          <Typography variant="caption" color={colors.textSecondary}>
            {room.current_participants || 1}/{room.max_users || 5} üye
          </Typography>
        </View>
        {isJoined && (
          <Button
            label="Ayrıl"
            variant="ghost"
            onPress={handleLeave}
            style={styles.leaveButton}
          />
        )}
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={item => item.id}
        style={styles.chatContainer}
        contentContainerStyle={styles.chatContent}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
        renderItem={({ item }) => {
          if (item.isSystem) {
            return (
              <View style={styles.systemMessageWrap}>
                <Typography variant="caption" color={colors.textSecondary}>{item.text}</Typography>
              </View>
            );
          }
          return (
            <ChatBubble
              message={item.text}
              isUser={item.isUser}
              timestamp={item.timestamp}
              isTyping={false}
            />
          );
        }}
        ListFooterComponent={isSending ? <ChatBubble message="" isUser={false} isTyping={true} /> : <View style={{ height: 10 }} />}
      />

      {!isJoined ? (
        <View style={styles.joinOverlay}>
          <Typography variant="body" style={{ textAlign: 'center', marginBottom: spacing.md }}>
            Sohbete katılmak ve mesaj göndermek için giriş yapın.
          </Typography>
          <Button label="Sohbete Katıl" onPress={handleJoin} isLoading={joining} />
        </View>
      ) : (
        <ChatInput onSend={handleSend} isSending={isSending} />
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitleWrap: {
    flex: 1,
  },
  leaveButton: {
    minHeight: 32,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  chatContainer: {
    flex: 1,
  },
  chatContent: {
    paddingVertical: spacing.lg,
  },
  systemMessageWrap: {
    alignItems: 'center',
    marginVertical: spacing.sm,
    backgroundColor: 'rgba(0,0,0,0.03)',
    alignSelf: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: borderRadius.md,
  },
  joinOverlay: {
    padding: spacing.xl,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    ...Platform.select({
      ios: {
        shadowColor: colors.textPrimary,
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
      },
      android: {
        elevation: 10,
      }
    }),
  }
});