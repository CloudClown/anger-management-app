import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

interface TriggerChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

export default function TriggerChip({ label, selected, onPress }: TriggerChipProps) {
  const { colors, fonts, borderRadius } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.chip,
        {
          backgroundColor: selected ? colors.primary : `${colors.primary}10`,
          borderColor: selected ? colors.primary : `${colors.primary}30`,
          borderRadius: borderRadius.full,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text
        style={[
          styles.chipText,
          {
            fontFamily: fonts.bodySemi,
            color: selected ? colors.white : colors.primary,
          },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 13,
  },
});
