import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { BarChart } from 'react-native-gifted-charts';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { getRecentEpisodes, Episode } from '../../services/firestore';
import { getDayOfWeek, getDateKey } from '../../utils/formatDate';
import EpisodeCard from '../../components/EpisodeCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorDisplay from '../../components/ErrorDisplay';

const { width } = Dimensions.get('window');

function getLast7Days(): { label: string; dateKey: string }[] {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    days.push({
      label: getDayOfWeek(date),
      dateKey: getDateKey(date),
    });
  }
  return days;
}

function getIntensityColor(value: number): string {
  if (value <= 3) return '#4CAF50';
  if (value <= 5) return '#FFC107';
  if (value <= 7) return '#FF9800';
  if (value <= 9) return '#E8694A';
  return '#B71C1C';
}

export default function HistoryScreen() {
  const { colors, fonts, borderRadius, shadow } = useTheme();
  const { user } = useAuth();

  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = useCallback(async () => {
    if (!user) return;
    try {
      const eps = await getRecentEpisodes(user.uid, 7);
      setEpisodes(eps);
      setError('');
    } catch (err) {
      setError('Failed to load history.');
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

  const last7Days = getLast7Days();

  const barData = last7Days.map((day) => {
    const dayEpisodes = episodes.filter((ep) => {
      const epDateKey = getDateKey(ep.timestamp.toDate());
      return epDateKey === day.dateKey;
    });
    const avg = dayEpisodes.length > 0
      ? Math.round(dayEpisodes.reduce((sum, ep) => sum + ep.intensity, 0) / dayEpisodes.length)
      : 0;
    return {
      value: avg,
      label: day.label,
      frontColor: avg > 0 ? getIntensityColor(avg) : colors.divider,
      labelTextStyle: { color: colors.textLight, fontSize: 11 },
    };
  });

  const calendarData = last7Days.map((day) => {
    const count = episodes.filter((ep) => {
      const epDateKey = getDateKey(ep.timestamp.toDate());
      return epDateKey === day.dateKey;
    }).length;
    return { day: day.label, count };
  });

  if (loading) return <LoadingSpinner />;
  if (error && episodes.length === 0) {
    return <ErrorDisplay message={error} onRetry={fetchData} />;
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.scrollContent}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
      }
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { fontFamily: fonts.heading, color: colors.text, fontSize: 26 }]}>
          History
        </Text>
        <Text style={[styles.subtitle, { fontFamily: fonts.body, color: colors.textSecondary }]}>
          Your anger patterns this week
        </Text>
      </View>

      <View style={[styles.chartCard, { backgroundColor: '#FFFFFF', borderRadius: borderRadius.lg, ...shadow.card }]}>
        <Text style={[styles.chartTitle, { fontFamily: fonts.bodySemi, color: colors.text }]}>
          Average Intensity
        </Text>
        <View style={styles.chartContainer}>
          <BarChart
            data={barData}
            barWidth={width * 0.08}
            spacing={width * 0.04}
            roundedTop
            roundedBottom
            noOfSections={5}
            maxValue={10}
            yAxisThickness={0}
            xAxisThickness={0}
            yAxisTextStyle={{ color: colors.textLight, fontSize: 10 }}
            isAnimated
            animationDuration={800}
            backgroundColor="transparent"
            rulesColor={colors.divider}
            rulesType="dashed"
            initialSpacing={width * 0.02}
            endSpacing={width * 0.02}
          />
        </View>
      </View>

      <View style={[styles.calendarCard, { backgroundColor: '#FFFFFF', borderRadius: borderRadius.lg, ...shadow.card }]}>
        <Text style={[styles.chartTitle, { fontFamily: fonts.bodySemi, color: colors.text }]}>
          Log Frequency
        </Text>
        <View style={styles.calendarRow}>
          {calendarData.map((item) => (
            <View key={item.day} style={styles.calendarDay}>
              <Text style={[styles.calendarDayLabel, { fontFamily: fonts.body, color: colors.textSecondary, fontSize: 12 }]}>
                {item.day}
              </Text>
              <View
                style={[
                  styles.calendarDot,
                  {
                    backgroundColor: item.count > 0 ? colors.primary : colors.divider,
                    width: item.count > 2 ? 32 : item.count > 1 ? 24 : item.count > 0 ? 16 : 12,
                    height: 12,
                    borderRadius: 6,
                  },
                ]}
              />
            </View>
          ))}
        </View>
      </View>

      <View style={styles.episodesSection}>
        <Text style={[styles.sectionTitle, { fontFamily: fonts.bodySemi, color: colors.text }]}>
          Recent Episodes
        </Text>
        {episodes.length === 0 ? (
          <View style={[styles.emptyState, { backgroundColor: '#FFFFFF', borderRadius: borderRadius.md, ...shadow.card }]}>
            <Text style={styles.emptyEmoji}>📭</Text>
            <Text style={[styles.emptyText, { fontFamily: fonts.body, color: colors.textSecondary }]}>
              No episodes logged this week
            </Text>
          </View>
        ) : (
          episodes.map((episode) => (
            <EpisodeCard key={episode.id} episode={episode} />
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
    gap: 20,
  },
  header: {
    marginBottom: 8,
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 4,
  },
  chartCard: {
    padding: 20,
  },
  chartTitle: {
    fontSize: 16,
    marginBottom: 12,
  },
  chartContainer: {
    height: 200,
  },
  calendarCard: {
    padding: 20,
  },
  calendarRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  calendarDay: {
    alignItems: 'center',
    gap: 8,
  },
  calendarDayLabel: {
    textAlign: 'center',
  },
  calendarDot: {
    borderRadius: 6,
  },
  episodesSection: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 16,
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
    gap: 8,
  },
  emptyEmoji: {
    fontSize: 32,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
  },
});
