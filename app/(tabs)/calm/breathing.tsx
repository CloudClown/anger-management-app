import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../../../contexts/ThemeContext';
import BreathingCircle from '../../../components/BreathingCircle';

export default function BreathingScreen() {
  const { colors } = useTheme();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <BreathingCircle />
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
    gap: 16,
  },
});
