import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

const STEPS = [
  { number: 5, sense: 'See', prompt: 'Name 5 things you can see', placeholder: 'e.g., a tree, a cup...' },
  { number: 4, sense: 'Hear', prompt: 'Name 4 things you can hear', placeholder: 'e.g., birds, traffic...' },
  { number: 3, sense: 'Touch', prompt: 'Name 3 things you can touch', placeholder: 'e.g., your clothes, a desk...' },
  { number: 2, sense: 'Smell', prompt: 'Name 2 things you can smell', placeholder: 'e.g., coffee, fresh air...' },
  { number: 1, sense: 'Taste', prompt: 'Name 1 thing you can taste', placeholder: 'e.g., mint, toothpaste...' },
];

export default function GroundingExercise() {
  const { colors, fonts, borderRadius, shadow, spacing } = useTheme();
  const [currentStep, setCurrentStep] = useState(0);
  const [inputs, setInputs] = useState<string[]>(['', '', '', '', '']);
  const [isComplete, setIsComplete] = useState(false);

  const step = STEPS[currentStep];

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsComplete(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setInputs(['', '', '', '', '']);
    setIsComplete(false);
  };

  if (isComplete) {
    return (
      <View style={styles.container}>
        <Text style={[styles.title, { fontFamily: fonts.heading, color: colors.text }]}>
          5-4-3-2-1 Grounding
        </Text>
        <View style={[styles.completeCard, { backgroundColor: '#FFFFFF', borderRadius: borderRadius.lg, ...shadow.card }]}>
          <Text style={[styles.completeEmoji, { fontSize: 48 }]}>🌱</Text>
          <Text style={[styles.completeTitle, { fontFamily: fonts.heading, color: colors.text }]}>
            Great job!
          </Text>
          <Text style={[styles.completeText, { fontFamily: fonts.body, color: colors.textSecondary }]}>
            You've completed the grounding exercise. Take a deep breath and notice how you feel now.
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.primary, borderRadius: borderRadius.md }]}
          onPress={handleReset}
          activeOpacity={0.8}
        >
          <Text style={[styles.buttonText, { fontFamily: fonts.bodySemi, color: colors.white }]}>
            Start Over
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { fontFamily: fonts.heading, color: colors.text }]}>
        5-4-3-2-1 Grounding
      </Text>
      <Text style={[styles.subtitle, { fontFamily: fonts.body, color: colors.textSecondary }]}>
        A sensory technique to stay present
      </Text>

      <View style={styles.progressRow}>
        {STEPS.map((s, i) => (
          <View
            key={s.number}
            style={[
              styles.progressDot,
              {
                backgroundColor: i <= currentStep ? colors.primary : colors.divider,
                borderRadius: borderRadius.full,
              },
            ]}
          >
            <Text style={[styles.progressText, { fontFamily: fonts.bodySemi, color: i <= currentStep ? colors.white : colors.textLight, fontSize: 11 }]}>
              {s.number}
            </Text>
          </View>
        ))}
      </View>

      <View style={[styles.stepCard, { backgroundColor: '#FFFFFF', borderRadius: borderRadius.lg, ...shadow.card }]}>
        <View style={[styles.numberBadge, { backgroundColor: `${colors.primary}15` }]}>
          <Text style={[styles.numberText, { fontFamily: fonts.heading, color: colors.primary, fontSize: 32 }]}>
            {step.number}
          </Text>
        </View>
        <Text style={[styles.senseLabel, { fontFamily: fonts.bodySemi, color: colors.primary }]}>
          {step.sense}
        </Text>
        <Text style={[styles.promptText, { fontFamily: fonts.body, color: colors.text }]}>
          {step.prompt}
        </Text>
        <TextInput
          style={[styles.input, { fontFamily: fonts.body, color: colors.text, borderColor: colors.divider, borderRadius: borderRadius.md }]}
          value={inputs[currentStep]}
          onChangeText={(text) => {
            const newInputs = [...inputs];
            newInputs[currentStep] = text;
            setInputs(newInputs);
          }}
          placeholder={step.placeholder}
          placeholderTextColor={colors.textLight}
          multiline
        />
      </View>

      <View style={styles.buttonRow}>
        {currentStep > 0 && (
          <TouchableOpacity
            style={[styles.backButton, { borderColor: colors.divider, borderRadius: borderRadius.md }]}
            onPress={handleBack}
            activeOpacity={0.7}
          >
            <Text style={[styles.backButtonText, { fontFamily: fonts.bodySemi, color: colors.textSecondary }]}>
              Back
            </Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[styles.nextButton, { backgroundColor: colors.primary, borderRadius: borderRadius.md }]}
          onPress={handleNext}
          activeOpacity={0.8}
        >
          <Text style={[styles.buttonText, { fontFamily: fonts.bodySemi, color: colors.white }]}>
            {currentStep === STEPS.length - 1 ? 'Finish' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 16,
    paddingVertical: 24,
  },
  title: {
    fontSize: 24,
  },
  subtitle: {
    fontSize: 14,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  progressDot: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressText: {
    textAlign: 'center',
  },
  stepCard: {
    width: '100%',
    padding: 24,
    alignItems: 'center',
    gap: 12,
    marginTop: 8,
  },
  numberBadge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberText: {
    textAlign: 'center',
  },
  senseLabel: {
    fontSize: 16,
  },
  promptText: {
    fontSize: 14,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    minHeight: 48,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 8,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  backButton: {
    borderWidth: 1,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  backButtonText: {
    fontSize: 15,
  },
  nextButton: {
    paddingHorizontal: 32,
    paddingVertical: 12,
  },
  buttonText: {
    fontSize: 15,
  },
  completeCard: {
    width: '100%',
    padding: 32,
    alignItems: 'center',
    gap: 12,
    marginTop: 8,
  },
  completeEmoji: {
    textAlign: 'center',
  },
  completeTitle: {
    fontSize: 22,
  },
  completeText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  button: {
    paddingHorizontal: 32,
    paddingVertical: 12,
    marginTop: 8,
  },
});
