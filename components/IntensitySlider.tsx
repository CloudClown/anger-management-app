import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

interface IntensitySliderProps {
  value: number;
  onChange: (value: number) => void;
}

function getIntensityColor(value: number): string {
  if (value <= 3) return '#4CAF50';
  if (value <= 5) return '#FFC107';
  if (value <= 7) return '#FF9800';
  if (value <= 9) return '#E8694A';
  return '#B71C1C';
}

export default function IntensitySlider({ value, onChange }: IntensitySliderProps) {
  const { colors, fonts, borderRadius } = useTheme();
  const color = getIntensityColor(value);

  const labels = ['Calm', 'Mild', 'Moderate', 'High', 'Extreme'];
  const labelIndex = Math.min(Math.floor((value - 1) / 2.5), 4);

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={[styles.label, { fontFamily: fonts.bodySemi, color: colors.text }]}>
          Intensity
        </Text>
        <View style={[styles.valueBadge, { backgroundColor: `${color}20`, borderRadius: borderRadius.full }]}>
          <Text style={[styles.valueText, { fontFamily: fonts.bodyBold, color }]}>
            {value}/10
          </Text>
        </View>
      </View>

      <View style={styles.sliderRow}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
          <TouchableOpacity
            key={num}
            style={[
              styles.sliderDot,
              {
                backgroundColor: num <= value ? getIntensityColor(num) : colors.divider,
                borderRadius: borderRadius.sm,
                height: num === value ? 36 : 28,
              },
            ]}
            onPress={() => onChange(num)}
            activeOpacity={0.7}
          >
            {num === value && (
              <Text style={[styles.dotText, { color: '#FFFFFF', fontFamily: fonts.bodySemi, fontSize: 11 }]}>
                {num}
              </Text>
            )}
          </TouchableOpacity>
        ))}
      </View>

      <View style={[styles.labelRow, { backgroundColor: `${color}10`, borderRadius: borderRadius.sm }]}>
        <Text style={[styles.labelText, { fontFamily: fonts.body, color }]}>
          {labels[labelIndex]}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 15,
  },
  valueBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  valueText: {
    fontSize: 14,
  },
  sliderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 4,
  },
  sliderDot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotText: {
    color: '#FFFFFF',
  },
  labelRow: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  labelText: {
    fontSize: 13,
  },
});
