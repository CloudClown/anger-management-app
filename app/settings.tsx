import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Switch,
  Alert,
  ScrollView,
  StyleSheet,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { updateUserProfile } from '../services/firestore';
import { scheduleDailyReminder, cancelAllReminders, requestNotificationPermission } from '../services/notifications';
import LoadingSpinner from '../components/LoadingSpinner';

export default function SettingsScreen() {
  const { colors, fonts, borderRadius, shadow } = useTheme();
  const { user, profile, logout, refreshProfile } = useAuth();

  const [name, setName] = useState(profile?.name || '');
  const [reminderEnabled, setReminderEnabled] = useState(profile?.reminderEnabled || false);
  const [reminderHour, setReminderHour] = useState(20);
  const [reminderMinute, setReminderMinute] = useState(0);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setReminderEnabled(profile.reminderEnabled);
      if (profile.reminderTime) {
        const [h, m] = profile.reminderTime.split(':').map(Number);
        setReminderHour(h);
        setReminderMinute(m);
      }
    }
  }, [profile]);

  const handleSaveName = async () => {
    if (!user || !name.trim()) return;
    setSaving(true);
    try {
      await updateUserProfile(user.uid, { name: name.trim() });
      await refreshProfile();
      Alert.alert('Updated', 'Name saved successfully.');
    } catch (err) {
      Alert.alert('Error', 'Failed to update name.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleReminder = async (value: boolean) => {
    if (!user) return;

    if (value) {
      const granted = await requestNotificationPermission();
      if (!granted) {
        Alert.alert('Permission Denied', 'Please enable notifications to use reminders.');
        return;
      }
      try {
        const timeStr = `${String(reminderHour).padStart(2, '0')}:${String(reminderMinute).padStart(2, '0')}`;
        await scheduleDailyReminder(reminderHour, reminderMinute, '');
        await updateUserProfile(user.uid, { reminderEnabled: true, reminderTime: timeStr });
        setReminderEnabled(true);
        await refreshProfile();
      } catch (err) {
        Alert.alert('Error', 'Failed to set reminder.');
      }
    } else {
      try {
        await cancelAllReminders();
        await updateUserProfile(user.uid, { reminderEnabled: false });
        setReminderEnabled(false);
        await refreshProfile();
      } catch (err) {
        Alert.alert('Error', 'Failed to cancel reminder.');
      }
    }
  };

  const handleUpdateTime = (field: 'hour' | 'minute', delta: number) => {
    if (field === 'hour') {
      const newHour = (reminderHour + delta + 24) % 24;
      setReminderHour(newHour);
    } else {
      const newMinute = (reminderMinute + delta + 60) % 60;
      setReminderMinute(newMinute);
    }
  };

  const handleSaveTime = async () => {
    if (!user) return;
    setSaving(true);
    try {
      const timeStr = `${String(reminderHour).padStart(2, '0')}:${String(reminderMinute).padStart(2, '0')}`;
      if (reminderEnabled) {
        await scheduleDailyReminder(reminderHour, reminderMinute, '');
      }
      await updateUserProfile(user.uid, { reminderTime: timeStr });
      await refreshProfile();
      Alert.alert('Updated', 'Reminder time saved.');
    } catch (err) {
      Alert.alert('Error', 'Failed to update reminder time.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log Out',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/onboarding');
        },
      },
    ]);
  };

  if (saving) return <LoadingSpinner />;

  const formatTime12 = (h: number, m: number) => {
    const period = h >= 12 ? 'PM' : 'AM';
    const hour12 = h % 12 || 12;
    return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { fontFamily: fonts.heading, color: colors.text, fontSize: 26 }]}>
          Settings
        </Text>
      </View>

      <View style={[styles.card, { backgroundColor: '#FFFFFF', borderRadius: borderRadius.lg, ...shadow.card }]}>
        <Text style={[styles.cardTitle, { fontFamily: fonts.bodySemi, color: colors.text }]}>
          Display Name
        </Text>
        <View style={styles.nameRow}>
          <TextInput
            style={[styles.nameInput, { fontFamily: fonts.body, color: colors.text, borderColor: colors.divider, borderRadius: borderRadius.md }]}
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            placeholderTextColor={colors.textLight}
            autoCapitalize="words"
          />
          <TouchableOpacity
            style={[styles.saveButton, { backgroundColor: colors.primary, borderRadius: borderRadius.md }]}
            onPress={handleSaveName}
            activeOpacity={0.8}
          >
            <Text style={[styles.saveButtonText, { fontFamily: fonts.bodySemi, color: colors.white }]}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: '#FFFFFF', borderRadius: borderRadius.lg, ...shadow.card }]}>
        <View style={styles.reminderHeader}>
          <Text style={[styles.cardTitle, { fontFamily: fonts.bodySemi, color: colors.text }]}>
            Daily Reminder
          </Text>
          <Switch
            value={reminderEnabled}
            onValueChange={handleToggleReminder}
            trackColor={{ false: colors.divider, true: colors.primary }}
            thumbColor="#FFFFFF"
          />
        </View>

        {reminderEnabled && (
          <View style={styles.timeSection}>
            <View style={styles.timePicker}>
              <TouchableOpacity
                style={[styles.timeButton, { borderColor: colors.divider, borderRadius: borderRadius.md }]}
                onPress={() => handleUpdateTime('hour', -1)}
              >
                <Text style={[styles.timeButtonText, { fontFamily: fonts.bodyBold, color: colors.text }]}>-</Text>
              </TouchableOpacity>
              <Text style={[styles.timeDisplay, { fontFamily: fonts.heading, color: colors.text, fontSize: 28 }]}>
                {formatTime12(reminderHour, reminderMinute)}
              </Text>
              <TouchableOpacity
                style={[styles.timeButton, { borderColor: colors.divider, borderRadius: borderRadius.md }]}
                onPress={() => handleUpdateTime('hour', 1)}
              >
                <Text style={[styles.timeButtonText, { fontFamily: fonts.bodyBold, color: colors.text }]}>+</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              style={[styles.saveTimeButton, { backgroundColor: colors.primary, borderRadius: borderRadius.md }]}
              onPress={handleSaveTime}
              activeOpacity={0.8}
            >
              <Text style={[styles.saveButtonText, { fontFamily: fonts.bodySemi, color: colors.white }]}>
                Update Time
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <TouchableOpacity
        style={[styles.logoutButton, { borderColor: colors.accent, borderRadius: borderRadius.md }]}
        onPress={handleLogout}
        activeOpacity={0.7}
      >
        <Text style={[styles.logoutText, { fontFamily: fonts.bodySemi, color: colors.accent }]}>
          Log Out
        </Text>
      </TouchableOpacity>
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
    gap: 20,
  },
  header: {
    marginBottom: 8,
  },
  title: {
    textAlign: 'center',
  },
  card: {
    padding: 20,
    gap: 12,
  },
  cardTitle: {
    fontSize: 16,
  },
  nameRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  nameInput: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 15,
  },
  saveButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  saveButtonText: {
    fontSize: 14,
  },
  reminderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeSection: {
    gap: 12,
    marginTop: 8,
  },
  timePicker: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  timeButton: {
    width: 44,
    height: 44,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeButtonText: {
    fontSize: 20,
    textAlign: 'center',
  },
  timeDisplay: {
    minWidth: 120,
    textAlign: 'center',
  },
  saveTimeButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  logoutButton: {
    borderWidth: 1.5,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  logoutText: {
    fontSize: 16,
  },
});
