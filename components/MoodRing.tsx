import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

interface MoodRingProps {
  intensity: number;
  size?: number;
}

function getIntensityColor(intensity: number): string {
  if (intensity <= 3) return '#4CAF50';
  if (intensity <= 5) return '#FFC107';
  if (intensity <= 7) return '#FF9800';
  if (intensity <= 9) return '#E8694A';
  return '#B71C1C';
}

function getIntensityLabel(intensity: number): string {
  if (intensity === 0) return 'No data';
  if (intensity <= 3) return 'Calm';
  if (intensity <= 5) return 'Mild';
  if (intensity <= 7) return 'Moderate';
  if (intensity <= 9) return 'High';
  return 'Extreme';
}

export default function MoodRing({ intensity, size = 180 }: MoodRingProps) {
  const { colors, fonts } = useTheme();
  const color = getIntensityColor(intensity);
  const label = getIntensityLabel(intensity);
  const strokeWidth = 10;
  const innerSize = size - strokeWidth * 2;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <View
        style={[
          styles.outerRing,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderColor: color,
            borderWidth: strokeWidth,
          },
        ]}
      >
        <View
          style={[
            styles.innerCircle,
            {
              width: innerSize,
              height: innerSize,
              borderRadius: innerSize / 2,
              backgroundColor: `${color}12`,
            },
          ]}
        >
          <View style={styles.textContainer}>
            <Text style={[styles.intensityValue, { color, fontFamily: fonts.heading, fontSize: size * 0.22 }]}>
              {intensity > 0 ? intensity.toFixed(1) : '--'}
            </Text>
            <View style={[styles.labelBadge, { backgroundColor: `${color}20` }]}>
              <Text style={[styles.label, { color, fontFamily: fonts.bodySemi, fontSize: 12 }]}>
                {label}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerRing: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: `${'#E8E5DD'}30`,
  },
  innerCircle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  intensityValue: {
    textAlign: 'center',
  },
  labelBadge: {
    marginTop: 4,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 2,
  },
  label: {
    textAlign: 'center',
  },
});
