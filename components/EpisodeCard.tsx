import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Episode } from '../services/firestore';
import { formatTimestamp } from '../utils/formatDate';
import { useTheme } from '../contexts/ThemeContext';

interface EpisodeCardProps {
  episode: Episode;
}

function getIntensityColor(intensity: number): string {
  if (intensity <= 3) return '#4CAF50';
  if (intensity <= 5) return '#FFC107';
  if (intensity <= 7) return '#FF9800';
  if (intensity <= 9) return '#E8694A';
  return '#B71C1C';
}

export default function EpisodeCard({ episode }: EpisodeCardProps) {
  const { colors, fonts, borderRadius, shadow, spacing } = useTheme();
  const color = getIntensityColor(episode.intensity);

  return (
    <View style={[styles.card, { backgroundColor: '#FFFFFF', borderRadius: borderRadius.md, ...shadow.card }]}>
      <View style={styles.headerRow}>
        <View style={[styles.intensityBadge, { backgroundColor: `${color}15` }]}>
          <Text style={[styles.intensityText, { fontFamily: fonts.bodyBold, color }]}>
            {episode.intensity}/10
          </Text>
        </View>
        <Text style={[styles.timeText, { fontFamily: fonts.body, color: colors.textLight }]}>
          {formatTimestamp(episode.timestamp)}
        </Text>
      </View>

      {episode.triggers.length > 0 && (
        <View style={styles.triggersRow}>
          {episode.triggers.slice(0, 3).map((trigger, index) => (
            <View key={index} style={[styles.triggerChip, { backgroundColor: `${colors.primary}10`, borderRadius: borderRadius.full }]}>
              <Text style={[styles.triggerText, { fontFamily: fonts.body, color: colors.primary, fontSize: 11 }]}>
                {trigger}
              </Text>
            </View>
          ))}
          {episode.triggers.length > 3 && (
            <Text style={[styles.triggerText, { fontFamily: fonts.body, color: colors.textLight, fontSize: 11 }]}>
              +{episode.triggers.length - 3}
            </Text>
          )}
        </View>
      )}

      {episode.note ? (
        <Text style={[styles.noteText, { fontFamily: fonts.body, color: colors.textSecondary }]} numberOfLines={2}>
          {episode.note}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    gap: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  intensityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  intensityText: {
    fontSize: 13,
  },
  timeText: {
    fontSize: 12,
  },
  triggersRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  triggerChip: {
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  triggerText: {
    textAlign: 'center',
  },
  noteText: {
    fontSize: 13,
    lineHeight: 18,
  },
});
