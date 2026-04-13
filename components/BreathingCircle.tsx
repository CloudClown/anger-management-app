import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

type BreathPhase = 'inhale' | 'hold' | 'exhale';

const PHASES: { name: BreathPhase; label: string; duration: number; instruction: string }[] = [
  { name: 'inhale', label: 'Breathe In', duration: 4000, instruction: '4 seconds' },
  { name: 'hold', label: 'Hold', duration: 7000, instruction: '7 seconds' },
  { name: 'exhale', label: 'Breathe Out', duration: 8000, instruction: '8 seconds' },
];

export default function BreathingCircle() {
  const { colors, fonts } = useTheme();
  const [isActive, setIsActive] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [cycles, setCycles] = useState(0);

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0.7)).current;

  const currentPhase = PHASES[phaseIndex];

  const resetAnimations = useCallback(() => {
    scaleAnim.setValue(1);
    opacityAnim.setValue(0.7);
  }, [scaleAnim, opacityAnim]);

  const runCycle = useCallback(() => {
    let cancelled = false;
    let cycleIndex = 0;

    const runPhase = (phaseIdx: number) => {
      if (cancelled) return;
      if (phaseIdx >= PHASES.length) {
        cycleIndex++;
        setCycles(cycleIndex);
        phaseIdx = 0;
      }

      setPhaseIndex(phaseIdx);
      const phase = PHASES[phaseIdx];

      if (phase.name === 'inhale') {
        Animated.parallel([
          Animated.timing(scaleAnim, {
            toValue: 1.4,
            duration: phase.duration,
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim, {
            toValue: 1,
            duration: phase.duration,
            useNativeDriver: true,
          }),
        ]).start(() => {
          setTimeout(() => runPhase(phaseIdx + 1), 100);
        });
      } else if (phase.name === 'hold') {
        Animated.timing(opacityAnim, {
          toValue: 0.8,
          duration: 500,
          useNativeDriver: true,
        }).start(() => {
          setTimeout(() => runPhase(phaseIdx + 1), phase.duration - 500);
        });
      } else if (phase.name === 'exhale') {
        Animated.parallel([
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: phase.duration,
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim, {
            toValue: 0.7,
            duration: phase.duration,
            useNativeDriver: true,
          }),
        ]).start(() => {
          setTimeout(() => runPhase(phaseIdx + 1), 100);
        });
      }
    };

    runPhase(0);

    return () => {
      cancelled = true;
    };
  }, [scaleAnim, opacityAnim]);

  useEffect(() => {
    if (!isActive) return;
    const cleanup = runCycle();
    return cleanup;
  }, [isActive, runCycle]);

  const handleToggle = () => {
    if (isActive) {
      setIsActive(false);
      setPhaseIndex(0);
      setCycles(0);
      resetAnimations();
    } else {
      setIsActive(true);
      setPhaseIndex(0);
      setCycles(0);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { fontFamily: fonts.heading, color: colors.text }]}>
        4-7-8 Breathing
      </Text>
      <Text style={[styles.subtitle, { fontFamily: fonts.body, color: colors.textSecondary }]}>
        A calming technique to reduce anxiety
      </Text>

      <View style={styles.circleContainer}>
        <Animated.View
          style={[
            styles.circle,
            {
              width: 200,
              height: 200,
              borderRadius: 100,
              backgroundColor: isActive ? `${colors.primary}25` : `${colors.primary}12`,
              borderColor: isActive ? colors.primary : `${colors.primary}40`,
            },
            {
              transform: [{ scale: scaleAnim }],
              opacity: opacityAnim,
            },
          ]}
        >
          <Text style={[styles.phaseLabel, { fontFamily: fonts.heading, color: colors.primary }]}>
            {isActive ? currentPhase.label : 'Start'}
          </Text>
          {isActive && (
            <Text style={[styles.phaseInstruction, { fontFamily: fonts.body, color: colors.textSecondary }]}>
              {currentPhase.instruction}
            </Text>
          )}
        </Animated.View>
      </View>

      {isActive && (
        <View style={[styles.cycleBadge, { backgroundColor: `${colors.primary}15` }]}>
          <Text style={[styles.cycleText, { fontFamily: fonts.bodySemi, color: colors.primary }]}>
            Cycles: {cycles}
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={[
          styles.button,
          {
            backgroundColor: isActive ? colors.accent : colors.primary,
            borderRadius: 16,
          },
        ]}
        onPress={handleToggle}
        activeOpacity={0.8}
      >
        <Text style={[styles.buttonText, { fontFamily: fonts.bodySemi, color: colors.white }]}>
          {isActive ? 'Stop' : 'Begin Breathing'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 20,
    paddingVertical: 24,
  },
  title: {
    fontSize: 24,
  },
  subtitle: {
    fontSize: 14,
  },
  circleContainer: {
    marginVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phaseLabel: {
    fontSize: 20,
  },
  phaseInstruction: {
    fontSize: 14,
    marginTop: 4,
  },
  cycleBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  cycleText: {
    fontSize: 14,
  },
  button: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    marginTop: 12,
  },
  buttonText: {
    fontSize: 16,
  },
});
