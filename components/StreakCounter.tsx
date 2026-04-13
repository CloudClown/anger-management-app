import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

interface StreakCounterProps {
  streak: number;
}

export default function StreakCounter({ streak }: StreakCounterProps) {
  const { colors, fonts } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: `${colors.accent}12` }]}>
      <View style={[styles.iconWrap, { backgroundColor: colors.accent }]}>
        <Text style={styles.iconText}>🔥</Text>
      </View>
      <View style={styles.textWrap}>
        <Text style={[styles.streakNumber, { fontFamily: fonts.heading, color: colors.text }]}>
          {streak}
        </Text>
        <Text style={[styles.streakLabel, { fontFamily: fonts.body, color: colors.textSecondary }]}>
          day streak
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 10,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 18,
  },
  textWrap: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  streakNumber: {
    fontSize: 20,
  },
  streakLabel: {
    fontSize: 13,
  },
});
