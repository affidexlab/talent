import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimatedCorridorHero } from '../components/AnimatedCorridorHero';
import { COLORS } from '../constants/theme';

const SLIDES = [
  {
    pill: 'LIVE NIGERIA & AFRICA TALENT BANK',
    title: 'Get Discovered by Global Startups.',
    desc: 'Engineers, Product & Project Managers, Accountants, and Ops leaders—vetted once, matched to UK, EU, MENA & US teams.',
  },
  {
    pill: '78+ TECH & NON-TECH ROLES',
    title: 'Your Career. Every Industry Sector.',
    desc: 'Tag your primary role, every role you are open to, and the sectors you have delivered in—from Fintech to Energy & SaaS.',
  },
  {
    pill: 'ZERO FEES · DIRECT EOR PAYROLL',
    title: 'Work Globally Without Leaving Home.',
    desc: 'Earn in USD, GBP, or EUR with compliant contracts, IP protection, and instant match alerts via affidexglobal.com.',
  },
];

export const OnboardingScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % SLIDES.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  const current = SLIDES[slideIdx];

  return (
    <View style={styles.container}>
      <Image source={require('../../assets/hero-dev.jpg')} style={styles.bgImage} />
      <LinearGradient
        colors={['rgba(8,34,61,0.62)', 'rgba(8,34,61,0.48)', 'rgba(8,34,61,0.92)', COLORS.navyDeep]}
        locations={[0, 0.38, 0.68, 1]}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView style={styles.safe}>
        <AnimatedCorridorHero />

        <View style={styles.bottomBlock}>
          <View style={styles.pillBadge}>
            <View style={styles.pingDot} />
            <Text style={styles.pillBadgeText}>{current.pill}</Text>
          </View>

          <Text style={styles.title}>{current.title}</Text>
          <Text style={styles.desc}>{current.desc}</Text>

          <View style={styles.dotsRow}>
            {SLIDES.map((_, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => setSlideIdx(i)}
                style={[styles.dot, i === slideIdx ? styles.dotActive : styles.dotInactive]}
              />
            ))}
          </View>

          <TouchableOpacity
            style={styles.primaryBtn}
            activeOpacity={0.88}
            onPress={() => navigation.navigate('RegisterContact')}
          >
            <Text style={styles.primaryBtnText}>Create Talent Profile →</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryBtn}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('SignIn')}
          >
            <Text style={styles.secondaryBtnText}>Already Registered? Sign In</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.navy },
  bgImage: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%', opacity: 0.6 },
  safe: { flex: 1, paddingHorizontal: 22, paddingBottom: 20, justifyContent: 'space-between' },
  bottomBlock: { gap: 10 },
  pillBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 99,
    backgroundColor: 'rgba(16, 185, 129, 0.22)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.4)',
  },
  pingDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: COLORS.emerald },
  pillBadgeText: { color: '#6EE7B7', fontSize: 10.5, fontWeight: '800', letterSpacing: 0.8 },
  title: { color: '#FFFFFF', fontSize: 26, fontWeight: '800', lineHeight: 32 },
  desc: { color: '#CBD5E1', fontSize: 13.5, lineHeight: 20 },
  dotsRow: { flexDirection: 'row', gap: 6, marginVertical: 4 },
  dot: { height: 6, borderRadius: 99 },
  dotActive: { width: 26, backgroundColor: COLORS.cyan },
  dotInactive: { width: 6, backgroundColor: 'rgba(255,255,255,0.3)' },
  primaryBtn: {
    backgroundColor: COLORS.cyan,
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 6,
  },
  primaryBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  secondaryBtn: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    paddingVertical: 13,
    borderRadius: 16,
    alignItems: 'center',
  },
  secondaryBtnText: { color: '#FFFFFF', fontSize: 13.5, fontWeight: '700' },
});
