import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import { Timestamp } from 'firebase/firestore';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { saveEpisode } from '../../services/firestore';
import IntensitySlider from '../../components/IntensitySlider';
import TriggerChip from '../../components/TriggerChip';
import TRIGGERS from '../../constants/triggers';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function LogEpisodeScreen() {
  const { colors, fonts, borderRadius, shadow, spacing } = useTheme();
  const { user, profile, refreshProfile } = useAuth();

  const [intensity, setIntensity] = useState(5);
  const [selectedTriggers, setSelectedTriggers] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);

  const userTriggers = profile?.triggers || [];
  const allTriggers = [...new Set([...userTriggers, ...TRIGGERS])];

  const toggleTrigger = (trigger: string) => {
    setSelectedTriggers((prev) => {
      if (prev.includes(trigger)) {
        return prev.filter((t) => t !== trigger);
      }
      return [...prev, trigger];
    });
  };

  const handleSave = async () => {
    if (!user) return;

    setSaving(true);
    try {
      await saveEpisode(user.uid, {
        intensity,
        triggers: selectedTriggers,
        note: note.trim(),
        timestamp: Timestamp.now(),
      });
      await refreshProfile();
      Alert.alert('Logged', 'Episode saved successfully.', [
        { text: 'OK', onPress: () => router.replace('/(tabs)') },
      ]);
    } catch (err) {
      Alert.alert('Error', 'Failed to save episode. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (saving) return <LoadingSpinner />;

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
          <Text style={[styles.title, { fontFamily: fonts.heading, color: colors.text, fontSize: 26 }]}>
            Log Episode
          </Text>
          <Text style={[styles.subtitle, { fontFamily: fonts.body, color: colors.textSecondary }]}>
            Take a moment to reflect on what happened
          </Text>
        </View>

        <View style={[styles.card, { backgroundColor: '#FFFFFF', borderRadius: borderRadius.lg, ...shadow.card }]}>
          <IntensitySlider value={intensity} onChange={setIntensity} />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { fontFamily: fonts.bodySemi, color: colors.text }]}>
            Triggers
          </Text>
          <Text style={[styles.sectionHint, { fontFamily: fonts.body, color: colors.textSecondary }]}>
            Select what triggered this episode
          </Text>
          <View style={styles.chipsContainer}>
            {allTriggers.map((trigger) => (
              <TriggerChip
                key={trigger}
                label={trigger}
                selected={selectedTriggers.includes(trigger)}
                onPress={() => toggleTrigger(trigger)}
              />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { fontFamily: fonts.bodySemi, color: colors.text }]}>
            Notes (optional)
          </Text>
          <TextInput
            style={[styles.noteInput, { fontFamily: fonts.body, color: colors.text, borderColor: colors.divider, backgroundColor: '#FFFFFF', borderRadius: borderRadius.md }]}
            value={note}
            onChangeText={setNote}
            placeholder="What happened? How are you feeling?"
            placeholderTextColor={colors.textLight}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity
          style={[styles.saveButton, { backgroundColor: colors.primary, borderRadius: borderRadius.md }]}
          onPress={handleSave}
          activeOpacity={0.8}
        >
          <Text style={[styles.saveButtonText, { fontFamily: fonts.bodySemi, color: colors.white }]}>
            Save Episode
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
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
    gap: 20,
  },
  header: {
    marginBottom: 4,
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 4,
  },
  card: {
    padding: 20,
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
  },
  sectionHint: {
    fontSize: 13,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  noteInput: {
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 100,
    fontSize: 15,
  },
  saveButton: {
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  saveButtonText: {
    fontSize: 16,
  },
});
