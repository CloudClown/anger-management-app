import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { getRecentEpisodes, getUserStats, Episode, UserStats } from '../../services/firestore';
import { calculateAverageIntensity } from '../../utils/streakHelper';
import { formatTimestamp } from '../../utils/formatDate';
import MoodRing from '../../components/MoodRing';
import StreakCounter from '../../components/StreakCounter';
import EpisodeCard from '../../components/EpisodeCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorDisplay from '../../components/ErrorDisplay';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function HomeScreen() {
  const { colors, fonts, borderRadius, shadow } = useTheme();
  const { user, profile } = useAuth();

  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = useCallback(async () => {
    if (!user) return;
    try {
      const [eps, st] = await Promise.all([
        getRecentEpisodes(user.uid, 7),
        getUserStats(user.uid),
      ]);
      setEpisodes(eps);
      setStats(st);
      setError('');
    } catch (err) {
      setError('Failed to load data. Pull down to retry.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [user]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const onRefresh = () => {
    setRefreshing(true);
    setLoading(false);
    fetchData();
  };

  if (loading) return <LoadingSpinner />;

  if (error && episodes.length === 0) {
    return <ErrorDisplay message={error} onRetry={fetchData} />;
  }

  const avgIntensity = calculateAverageIntensity(episodes);
  const lastEpisode = episodes.length > 0 ? episodes[0] : null;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
      }
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={styles.greetingRow}>
          <View style={styles.greetingTextWrap}>
            <Text style={[styles.greeting, { fontFamily: fonts.body, color: colors.textSecondary }]}>
              {getGreeting()},
            </Text>
            <Text style={[styles.name, { fontFamily: fonts.heading, color: colors.text, fontSize: 26 }]}>
              {profile?.name || 'there'}
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.settingsButton, { backgroundColor: '#FFFFFF', borderRadius: borderRadius.full, ...shadow.card }]}
            onPress={() => router.push('/settings')}
            activeOpacity={0.7}
          >
            <Text style={styles.settingsIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={[styles.moodSection, { alignItems: 'center' }]}>
        <Text style={[styles.moodTitle, { fontFamily: fonts.bodySemi, color: colors.textSecondary }]}>
          Your Mood This Week
        </Text>
        <MoodRing intensity={avgIntensity} size={180} />
      </View>

      {stats && stats.streak > 0 && (
        <View style={styles.streakSection}>
          <StreakCounter streak={stats.streak} />
        </View>
      )}

      {lastEpisode && (
        <View style={styles.lastEpisodeSection}>
          <Text style={[styles.sectionLabel, { fontFamily: fonts.bodySemi, color: colors.text }]}>
            Last Episode
          </Text>
          <EpisodeCard episode={lastEpisode} />
        </View>
      )}

      <TouchableOpacity
        style={[
          styles.fab,
          {
            backgroundColor: colors.accent,
            borderRadius: 28,
            ...shadow.elevated,
            right: 20,
          },
        ]}
        onPress={() => router.push('/(tabs)/log')}
        activeOpacity={0.8}
      >
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 100,
    gap: 24,
  },
  header: {
    marginBottom: 8,
  },
  greetingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greetingTextWrap: {
    flex: 1,
  },
  greeting: {
    fontSize: 15,
  },
  name: {
    marginTop: 2,
  },
  settingsButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsIcon: {
    fontSize: 20,
  },
  moodSection: {
    gap: 12,
  },
  moodTitle: {
    fontSize: 14,
  },
  streakSection: {
    marginTop: -8,
  },
  lastEpisodeSection: {
    gap: 8,
  },
  sectionLabel: {
    fontSize: 16,
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabIcon: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
  },
});
