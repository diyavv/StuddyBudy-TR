import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Vibration,
  Animated,
  StyleSheet,
} from 'react-native';
import { Screen } from '../../components/common/Screen';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Typography } from '../../components/common/Typography';
import { Skeleton } from '../../components/common/Skeleton';
import { colors, borderRadius, spacing } from '../../theme';
import { pomodoroApi, PomodoroStats } from '../../api/pomodoro';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const WORK_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;

export default function PomodoroScreen() {
  const [stats, setStats] = useState<PomodoroStats | null>(null);
  const [isLoadingStats, setIsLoadingStats] = useState(true);

  const [seconds, setSeconds] = useState(WORK_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [sessions, setSessions] = useState(0);

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const loadStats = async (isMounted: React.MutableRefObject<boolean>) => {
    try {
      const data = await pomodoroApi.getStats();
      if (isMounted.current) setStats(data);
    } catch (error) {
      if (isMounted.current) console.log('Error loading stats:', error);
    } finally {
      if (isMounted.current) setIsLoadingStats(false);
    }
  };

  useEffect(() => {
    const isMounted = { current: true };
    loadStats(isMounted);
    return () => {
      isMounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (isRunning) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scaleAnim, { toValue: 1.02, duration: 1500, useNativeDriver: true }),
          Animated.timing(scaleAnim, { toValue: 1, duration: 1500, useNativeDriver: true }),
        ])
      ).start();
    } else {
      scaleAnim.setValue(1);
    }
  }, [isRunning]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning && seconds > 0) {
      interval = setInterval(() => setSeconds(s => s - 1), 1000);
    } else if (seconds === 0) {
      Vibration.vibrate(500);
      if (!isBreak) {
        setSessions(s => s + 1);
        setIsBreak(true);
        setSeconds(BREAK_TIME);
      } else {
        setIsBreak(false);
        setSeconds(WORK_TIME);
      }
      setIsRunning(false);
      handleSessionEnd();
    }
    return () => { if (interval) clearInterval(interval); };
  }, [isRunning, seconds]);

  const handleSessionEnd = async () => {
    try {
      const duration = isBreak ? 5 : 25;
      await pomodoroApi.saveSession(duration, isBreak);
      const isMountedDumb = { current: true }; // Just update stats, unmount safety low priority here
      await loadStats(isMountedDumb);
    } catch (error) {
      console.log('Error saving session:', error);
    }
  };

  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  const toggleTimer = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    setIsRunning(false);
    setIsBreak(false);
    setSeconds(WORK_TIME);
  };

  return (
    <Screen safeArea scrollable contentContainerStyle={styles.container}>
      {/* Gentle Header */}
      <View style={styles.header}>
        <Typography variant="h2" style={styles.title}>
          Odak & Geçmiş
        </Typography>
        <Typography variant="bodySmall" color={colors.textSecondary}>
          Basit tut. Sadece hedefe odaklan.
        </Typography>
      </View>

      {/* Main Focus Card */}
      <Animated.View style={[styles.timerWrapper, { transform: [{ scale: scaleAnim }] }]}>
        <Card style={styles.timerCard}>
          <View style={styles.modeBadge}>
            <MaterialCommunityIcons
              name={isBreak ? "coffee-outline" : "brain"}
              size={20}
              color={isBreak ? colors.success : colors.primary}
            />
            <Typography variant="body" color={isBreak ? colors.success : colors.primary} style={styles.modeText}>
              {isBreak ? 'Mola Vakti' : 'Derin Çalışma'}
            </Typography>
          </View>

          <Typography variant="h1" style={styles.timerText}>
            {String(minutes).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </Typography>

          <Button
            label={isRunning ? (isBreak ? 'Molayı Duraklat' : 'Çalışmayı Duraklat') : 'Zamanlayıcıyı Başlat'}
            onPress={toggleTimer}
            style={[styles.mainButton, isRunning && { backgroundColor: colors.warning }]}
          />

          {!isRunning && seconds !== (isBreak ? BREAK_TIME : WORK_TIME) && (
            <Button
              label="Sıfırla"
              variant="ghost"
              onPress={resetTimer}
              style={{ marginTop: spacing.sm }}
            />
          )}
        </Card>
      </Animated.View>

      {/* Simplified Human Stats (No Dashboards) */}
      <View style={styles.friendlyStatsContainer}>
        {isLoadingStats ? (
          <Skeleton width="100%" height={80} style={{ borderRadius: borderRadius.lg }} />
        ) : (
          <View style={styles.friendlyMessage}>
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons name="fire" size={28} color={colors.warning} />
            </View>
            <View style={{ flex: 1 }}>
              <Typography variant="body" style={{ fontWeight: '600' }}>
                Harika Gidiyorsun!
              </Typography>
              <Typography variant="bodySmall" color={colors.textSecondary} style={{ marginTop: 2 }}>
                Toplamda {stats?.total_sessions || 0} seans tamamladın ve şu an {stats?.streak || 0} günlük bir seridesin. Birlikte daha iyiye!
              </Typography>
            </View>
          </View>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: spacing.xl,
    backgroundColor: colors.background,
  },
  header: {
    marginBottom: spacing.xxl,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  title: {
    marginBottom: spacing.xs,
  },
  timerWrapper: {
    width: '100%',
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  timerCard: {
    width: '100%',
    padding: spacing.xxl,
    alignItems: 'center',
    borderRadius: borderRadius.xxl,
    backgroundColor: colors.surface,
  },
  modeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    marginBottom: spacing.xxl,
    gap: spacing.xs,
  },
  modeText: {
    fontWeight: '600',
  },
  timerText: {
    fontSize: 72,
    letterSpacing: -1,
    marginBottom: spacing.xxl,
    fontWeight: '300',
    color: colors.textPrimary,
  },
  mainButton: {
    width: '100%',
    paddingVertical: spacing.lg,
  },
  friendlyStatsContainer: {
    width: '100%',
    paddingHorizontal: spacing.sm,
  },
  friendlyMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.primarySoft,
    borderRadius: borderRadius.xl,
    gap: spacing.md,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  }
});