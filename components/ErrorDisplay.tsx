import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

interface ErrorDisplayProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorDisplay({ message, onRetry }: ErrorDisplayProps) {
  const { colors, fonts, spacing, borderRadius } = useTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.card, { borderRadius: borderRadius.md }]}>
        <Text style={[styles.icon, { color: colors.accent }]}>!</Text>
        <Text style={[styles.message, { fontFamily: fonts.body, color: colors.text }]}>
          {message}
        </Text>
        {onRetry && (
          <TouchableOpacity
            style={[styles.retryButton, { backgroundColor: colors.primary, borderRadius: borderRadius.md }]}
            onPress={onRetry}
          >
            <Text style={[styles.retryText, { fontFamily: fonts.bodySemi, color: colors.white }]}>
              Try Again
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    alignItems: 'center',
    maxWidth: 320,
  },
  icon: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 12,
    width: 48,
    height: 48,
    lineHeight: 48,
    textAlign: 'center',
    borderRadius: 24,
    backgroundColor: '#FDEAE6',
  },
  message: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 20,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
  retryText: {
    fontSize: 14,
  },
});
