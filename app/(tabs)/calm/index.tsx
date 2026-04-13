import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '../../../contexts/ThemeContext';

export default function CalmToolsScreen() {
  const { colors, fonts, borderRadius, shadow } = useTheme();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { fontFamily: fonts.heading, color: colors.text, fontSize: 26 }]}>
          Calm Tools
        </Text>
        <Text style={[styles.subtitle, { fontFamily: fonts.body, color: colors.textSecondary }]}>
          Techniques to help you regain control
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.toolCard, { backgroundColor: '#FFFFFF', borderRadius: borderRadius.lg, ...shadow.card }]}
        onPress={() => router.push('/(tabs)/calm/breathing')}
        activeOpacity={0.8}
      >
        <View style={[styles.toolIcon, { backgroundColor: `${colors.primary}12` }]}>
          <Text style={styles.toolEmoji}>🌬️</Text>
        </View>
        <View style={styles.toolInfo}>
          <Text style={[styles.toolTitle, { fontFamily: fonts.headingSemi, color: colors.text, fontSize: 18 }]}>
            4-7-8 Breathing
          </Text>
          <Text style={[styles.toolDescription, { fontFamily: fonts.body, color: colors.textSecondary }]}>
            Breathe in for 4 seconds, hold for 7, breathe out for 8. This activates your parasympathetic nervous system.
          </Text>
        </View>
        <Text style={styles.toolArrow}>→</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.toolCard, { backgroundColor: '#FFFFFF', borderRadius: borderRadius.lg, ...shadow.card }]}
        onPress={() => router.push('/(tabs)/calm/grounding')}
        activeOpacity={0.8}
      >
        <View style={[styles.toolIcon, { backgroundColor: `${colors.accent}12` }]}>
          <Text style={styles.toolEmoji}>🖐️</Text>
        </View>
        <View style={styles.toolInfo}>
          <Text style={[styles.toolTitle, { fontFamily: fonts.headingSemi, color: colors.text, fontSize: 18 }]}>
            5-4-3-2-1 Grounding
          </Text>
          <Text style={[styles.toolDescription, { fontFamily: fonts.body, color: colors.textSecondary }]}>
            Name 5 things you see, 4 you hear, 3 you touch, 2 you smell, 1 you taste. Stay present.
          </Text>
        </View>
        <Text style={styles.toolArrow}>→</Text>
      </TouchableOpacity>

      <View style={[styles.tipCard, { backgroundColor: '#FFFFFF', borderRadius: borderRadius.lg, ...shadow.card }]}>
        <View style={[styles.toolIcon, { backgroundColor: '#E3F2FD' }]}>
          <Text style={styles.toolEmoji}>💧</Text>
        </View>
        <View style={styles.toolInfo}>
          <Text style={[styles.toolTitle, { fontFamily: fonts.headingSemi, color: colors.text, fontSize: 18 }]}>
            Cold Water Reset
          </Text>
          <Text style={[styles.toolDescription, { fontFamily: fonts.body, color: colors.textSecondary }]}>
            Splash cold water on your face or hold an ice cube. The temperature shift activates your mammalian dive reflex, slowing your heart rate and reducing anger almost instantly.
          </Text>
        </View>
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
    gap: 16,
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
  toolCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 16,
  },
  toolIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toolEmoji: {
    fontSize: 24,
  },
  toolInfo: {
    flex: 1,
    gap: 4,
  },
  toolTitle: {
    textAlign: 'left',
  },
  toolDescription: {
    fontSize: 13,
    lineHeight: 18,
  },
  toolArrow: {
    fontSize: 20,
    color: '#999',
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 16,
  },
});
