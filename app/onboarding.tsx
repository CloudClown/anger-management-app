import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { getAuthErrorMessage } from '../services/auth';
import TriggerChip from '../components/TriggerChip';
import TRIGGERS from '../constants/triggers';
import LoadingSpinner from '../components/LoadingSpinner';

export default function OnboardingScreen() {
  const { colors, fonts, borderRadius, shadow, spacing } = useTheme();
  const { signup } = useAuth();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedTriggers, setSelectedTriggers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const toggleTrigger = (trigger: string) => {
    setSelectedTriggers((prev) => {
      if (prev.includes(trigger)) {
        return prev.filter((t) => t !== trigger);
      }
      if (prev.length >= 3) return prev;
      return [...prev, trigger];
    });
  };

  const handleStepOne = () => {
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleCreateAccount = async () => {
    if (selectedTriggers.length === 0) {
      setError('Please select at least 1 trigger');
      return;
    }
    setError('');
    setLoading(true);

    try {
      await signup(email, password, name.trim(), selectedTriggers);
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
            Your companion for emotional wellness
          </Text>
        </View>

        {error ? (
          <View style={[styles.errorBanner, { backgroundColor: `${colors.accent}10`, borderRadius: borderRadius.md }]}>
            <Text style={[styles.errorText, { fontFamily: fonts.body, color: colors.accent }]}>{error}</Text>
          </View>
        ) : null}

        {step === 1 && (
          <View style={styles.formContainer}>
            <Text style={[styles.sectionTitle, { fontFamily: fonts.heading, color: colors.text }]}>
              Create your account
            </Text>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { fontFamily: fonts.bodySemi, color: colors.text }]}>Name</Text>
              <TextInput
                style={[styles.input, { fontFamily: fonts.body, color: colors.text, borderColor: colors.divider, backgroundColor: '#FFFFFF', borderRadius: borderRadius.md }]}
                value={name}
                onChangeText={setName}
                placeholder="What should we call you?"
                placeholderTextColor={colors.textLight}
                autoCapitalize="words"
              />
            </View>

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
                placeholder="Min 6 characters"
                placeholderTextColor={colors.textLight}
                secureTextEntry
              />
            </View>

            <TouchableOpacity
              style={[styles.primaryButton, { backgroundColor: colors.primary, borderRadius: borderRadius.md }]}
              onPress={handleStepOne}
              activeOpacity={0.8}
            >
              <Text style={[styles.primaryButtonText, { fontFamily: fonts.bodySemi, color: colors.white }]}>
                Continue
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 2 && (
          <View style={styles.formContainer}>
            <Text style={[styles.sectionTitle, { fontFamily: fonts.heading, color: colors.text }]}>
              What triggers your anger?
            </Text>
            <Text style={[styles.sectionSubtitle, { fontFamily: fonts.body, color: colors.textSecondary }]}>
              Select up to 3 common triggers (you can change these later)
            </Text>

            <View style={styles.chipsContainer}>
              {TRIGGERS.map((trigger) => (
                <TriggerChip
                  key={trigger}
                  label={trigger}
                  selected={selectedTriggers.includes(trigger)}
                  onPress={() => toggleTrigger(trigger)}
                />
              ))}
            </View>

            <View style={styles.stepButtons}>
              <TouchableOpacity
                style={[styles.secondaryButton, { borderColor: colors.divider, borderRadius: borderRadius.md }]}
                onPress={() => setStep(1)}
                activeOpacity={0.7}
              >
                <Text style={[styles.secondaryButtonText, { fontFamily: fonts.bodySemi, color: colors.textSecondary }]}>
                  Back
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.primaryButton, { backgroundColor: colors.primary, borderRadius: borderRadius.md }]}
                onPress={handleCreateAccount}
                activeOpacity={0.8}
              >
                <Text style={[styles.primaryButtonText, { fontFamily: fonts.bodySemi, color: colors.white }]}>
                  Get Started
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <TouchableOpacity
          onPress={() => router.push('/login')}
          activeOpacity={0.7}
        >
          <Text style={[styles.linkText, { fontFamily: fonts.body, color: colors.primary }]}>
            Already have an account? Log in
          </Text>
        </TouchableOpacity>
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
  sectionSubtitle: {
    fontSize: 14,
    marginTop: -8,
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
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  stepButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  primaryButton: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
  },
  secondaryButton: {
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: 16,
  },
  linkText: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
});
