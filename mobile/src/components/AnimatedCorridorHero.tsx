import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/theme';

export const AnimatedCorridorHero: React.FC = () => {
  const pulse1 = useRef(new Animated.Value(0)).current;
  const pulse2 = useRef(new Animated.Value(0)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loopPulse = (anim: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(anim, {
            toValue: 1,
            duration: 2200,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.timing(anim, { toValue: 0, duration: 0, useNativeDriver: true }),
        ])
      );

    const loopFloat = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -7,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    const a1 = loopPulse(pulse1, 0);
    const a2 = loopPulse(pulse2, 1100);
    a1.start();
    a2.start();
    loopFloat.start();

    return () => {
      a1.stop();
      a2.stop();
      loopFloat.stop();
    };
  }, [pulse1, pulse2, floatAnim]);

  const ringStyle = (anim: Animated.Value, borderColor: string) => ({
    borderColor,
    transform: [
      {
        scale: anim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.95, 1.55],
        }),
      },
    ],
    opacity: anim.interpolate({
      inputRange: [0, 0.7, 1],
      outputRange: [0.75, 0.25, 0],
    }),
  });

  return (
    <View style={styles.stage}>
      <View style={styles.corridorRow}>
        <Text style={styles.corridorLabel}>LAGOS · ACCRA · NAIROBI</Text>
        <Text style={styles.corridorLabel}>→ LONDON · BERLIN · NYC</Text>
      </View>

      <View style={styles.centerZone}>
        <Animated.View style={[styles.pulseRing, ringStyle(pulse1, COLORS.cyan)]} />
        <Animated.View style={[styles.pulseRing, ringStyle(pulse2, COLORS.emerald)]} />

        <Animated.View style={[styles.logoBox, { transform: [{ translateY: floatAnim }] }]}>
          <Image source={require('../../assets/icon.png')} style={styles.logoImg} />
        </Animated.View>

        <Animated.View style={[styles.pill, styles.pillTopLeft, { transform: [{ translateY: floatAnim }] }]}>
          <Text style={styles.pillText}>⚡ Python / AI ✓</Text>
        </Animated.View>
        <Animated.View style={[styles.pill, styles.pillTopRight, styles.pillEmerald]}>
          <Text style={[styles.pillText, { color: '#A7F3D0' }]}>📊 Accountant (ICAN) ✓</Text>
        </Animated.View>
        <Animated.View style={[styles.pill, styles.pillBottomLeft, styles.pillCyan]}>
          <Text style={[styles.pillText, { color: '#BAE6FD' }]}>🚀 Product Mgr ✓</Text>
        </Animated.View>
        <Animated.View style={[styles.pill, styles.pillBottomRight, { transform: [{ translateY: floatAnim }] }]}>
          <Text style={[styles.pillText, { color: '#FDE68A' }]}>98% Global Match</Text>
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  stage: { width: '100%', paddingTop: 12 },
  corridorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  corridorLabel: {
    color: '#7DD3FC',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
  centerZone: {
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  pulseRing: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 28,
    borderWidth: 1.5,
  },
  logoBox: {
    width: 82,
    height: 82,
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(56, 189, 248, 0.55)',
    backgroundColor: COLORS.navyDeep,
    elevation: 10,
  },
  logoImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  pill: {
    position: 'absolute',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 99,
    backgroundColor: 'rgba(8, 34, 61, 0.78)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  pillEmerald: {
    backgroundColor: 'rgba(16, 185, 129, 0.24)',
    borderColor: 'rgba(16, 185, 129, 0.45)',
  },
  pillCyan: {
    backgroundColor: 'rgba(56, 189, 248, 0.22)',
    borderColor: 'rgba(56, 189, 248, 0.45)',
  },
  pillTopLeft: { left: 0, top: 10 },
  pillTopRight: { right: 0, top: 18 },
  pillBottomLeft: { left: 8, bottom: 12 },
  pillBottomRight: { right: 6, bottom: 16 },
  pillText: { color: '#FFFFFF', fontSize: 10.5, fontWeight: '700' },
});
