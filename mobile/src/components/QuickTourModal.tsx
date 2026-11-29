import React, { useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../constants/theme';

const TOUR_STEPS = [
  {
    icon: '🎯',
    badge: 'STEP 1 OF 4',
    title: 'Welcome to Your Talent Hub',
    desc: 'Your Dashboard tracks your Profile Strength and Vetting Status in real time. Aim for 100% completion so our team prioritizes your profile for UK, EU, MENA, and US startups.',
  },
  {
    icon: '📄',
    badge: 'STEP 2 OF 4',
    title: 'Keep Your CV & Credentials Updated',
    desc: 'Use the CV Vault tab anytime to upload a fresh Resume/CV or add certifications like ICAN/ACCA, PMP, AWS, Microsoft, or Degrees.',
  },
  {
    icon: '⚡',
    badge: 'STEP 3 OF 4',
    title: 'Direct Employer Match Offers',
    desc: 'When an international company hiring through affidexglobal.com matches your role and sector experience, your offer lands directly in the Matches tab with 1-tap interview acceptance.',
  },
  {
    icon: '🔔',
    badge: 'STEP 4 OF 4',
    title: 'Stay Ready & In Control',
    desc: 'In Profile Settings, toggle your availability anytime and keep WhatsApp, Push, and Email alerts ON so you never miss a global interview invite.',
  },
];

interface Props {
  visible: boolean;
  onClose: () => void;
}

export const QuickTourModal: React.FC<Props> = ({ visible, onClose }) => {
  const [step, setStep] = useState(0);
  const current = TOUR_STEPS[step];
  const isLast = step === TOUR_STEPS.length - 1;

  const handleClose = () => {
    setStep(0);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleClose}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <View style={styles.topBar}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{current.badge}</Text>
            </View>
            <TouchableOpacity onPress={handleClose}>
              <Text style={styles.skipText}>Skip Tour</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.iconWrap}>
            <Text style={{ fontSize: 34 }}>{current.icon}</Text>
          </View>

          <Text style={styles.title}>{current.title}</Text>
          <Text style={styles.desc}>{current.desc}</Text>

          <View style={styles.dots}>
            {TOUR_STEPS.map((_, i) => (
              <View
                key={i}
                style={[styles.dot, i === step ? styles.dotActive : styles.dotInactive]}
              />
            ))}
          </View>

          <View style={styles.btnRow}>
            {step > 0 && (
              <TouchableOpacity
                style={styles.backBtn}
                onPress={() => setStep((s) => s - 1)}
              >
                <Text style={styles.backBtnText}>Back</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={styles.nextBtn}
              onPress={() => (isLast ? handleClose() : setStep((s) => s + 1))}
            >
              <Text style={styles.nextBtnText}>{isLast ? 'Start Exploring →' : 'Next →'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(5, 22, 41, 0.78)',
    justifyContent: 'center',
    padding: 22,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 28,
    padding: 24,
    gap: 14,
  },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  badge: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
  },
  badgeText: { color: '#0369A1', fontSize: 10.5, fontWeight: '800', letterSpacing: 0.7 },
  skipText: { color: COLORS.muted, fontSize: 12.5, fontWeight: '700' },
  iconWrap: {
    width: 68,
    height: 68,
    borderRadius: 22,
    backgroundColor: '#F0F9FF',
    borderWidth: 1,
    borderColor: '#BAE6FD',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 6,
  },
  title: { fontSize: 20, fontWeight: '800', color: COLORS.navy, textAlign: 'center' },
  desc: { fontSize: 13.5, color: '#475569', lineHeight: 21, textAlign: 'center' },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginVertical: 4 },
  dot: { height: 6, borderRadius: 99 },
  dotActive: { width: 24, backgroundColor: COLORS.navy },
  dotInactive: { width: 6, backgroundColor: '#CBD5E1' },
  btnRow: { flexDirection: 'row', gap: 10, marginTop: 4 },
  backBtn: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    paddingVertical: 14,
    borderRadius: 15,
    alignItems: 'center',
  },
  backBtnText: { color: '#475569', fontSize: 14, fontWeight: '700' },
  nextBtn: {
    flex: 2,
    backgroundColor: COLORS.navy,
    paddingVertical: 14,
    borderRadius: 15,
    alignItems: 'center',
  },
  nextBtnText: { color: '#FFFFFF', fontSize: 14.5, fontWeight: '800' },
});
