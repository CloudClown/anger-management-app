import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { getAuthErrorMessage } from '../services/auth';
import LoadingSpinner from '../components/LoadingSpinner';

export default function LoginScreen() {
  const { colors, fonts, borderRadius } = useTheme();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }
    if (password.length < 6) {
      setError('Please enter your password');
      return;
    }
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      router.replace('/(tabs)');
    } catch (err: any) {
      setError(getAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.logo, { fontFamily: fonts.heading, color: colors.primary, fontSize: 32 }]}>
            CalmCore
          </Text>
          <Text style={[styles.tagline, { fontFamily: fonts.body, color: colors.textSecondary }]}>
            Welcome back
          </Text>
        </View>

        {error ? (
          <View style={[styles.errorBanner, { backgroundColor: `${colors.accent}10`, borderRadius: borderRadius.md }]}>
            <Text style={[styles.errorText, { fontFamily: fonts.body, color: colors.accent }]}>{error}</Text>
          </View>
        ) : null}

        <View style={styles.formContainer}>
          <Text style={[styles.sectionTitle, { fontFamily: fonts.heading, color: colors.text }]}>
            Log In
          </Text>

          <View style={styles.inputGroup}>
            <Text style={[styles.inputLabel, { fontFamily: fonts.bodySemi, color: colors.text }]}>Email</Text>
            <TextInput
              style={[styles.input, { fontFamily: fonts.body, color: colors.text, borderColor: colors.divider, backgroundColor: '#FFFFFF', borderRadius: borderRadius.md }]}
              value={email}
              onChangeText={setEmail}
              placeholder="your@email.com"
              placeholderTextColor={colors.textLight}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.inputLabel, { fontFamily: fonts.bodySemi, color: colors.text }]}>Password</Text>
            <TextInput
              style={[styles.input, { fontFamily: fonts.body, color: colors.text, borderColor: colors.divider, backgroundColor: '#FFFFFF', borderRadius: borderRadius.md }]}
              value={password}
              onChangeText={setPassword}
              placeholder="Your password"
              placeholderTextColor={colors.textLight}
              secureTextEntry
            />
          </View>

          <TouchableOpacity
            style={[styles.primaryButton, { backgroundColor: colors.primary, borderRadius: borderRadius.md }]}
            onPress={handleLogin}
            activeOpacity={0.8}
          >
            <Text style={[styles.primaryButtonText, { fontFamily: fonts.bodySemi, color: colors.white }]}>
              Log In
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/onboarding')}
            activeOpacity={0.7}
          >
            <Text style={[styles.linkText, { fontFamily: fonts.body, color: colors.primary }]}>
              Don't have an account? Sign up
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
    gap: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    textAlign: 'center',
  },
  tagline: {
    fontSize: 14,
    marginTop: 4,
    textAlign: 'center',
  },
  errorBanner: {
    padding: 12,
    marginBottom: 8,
  },
  errorText: {
    fontSize: 13,
    textAlign: 'center',
  },
  formContainer: {
    gap: 16,
  },
  sectionTitle: {
    fontSize: 22,
  },
  inputGroup: {
    gap: 6,
  },
  inputLabel: {
    fontSize: 13,
  },
  input: {
    height: 52,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 15,
  },
  primaryButton: {
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryButtonText: {
    fontSize: 16,
  },
  linkText: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
});
