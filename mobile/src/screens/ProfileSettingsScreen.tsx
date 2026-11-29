import React, { useState } from 'react';
import {
  Linking,
  Modal,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SUPPORT_EMAIL } from '../constants/theme';
import { useTalent } from '../context/TalentContext';

export const ProfileSettingsScreen: React.FC = () => {
  const { profile, updateProfile, signOut, setShowQuickTour } = useTalent();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const openDeletionEmail = () => {
    const subject = encodeURIComponent('Affidex Talent - Account & Data Deletion Request');
    const body = encodeURIComponent(
      `Hello Affidex Global Data Protection Team,\n\nPlease permanently delete my Affidex Talent account, CV, and supporting credentials.\n\nRegistered Name: ${profile.fullName}\nRegistered Email: ${profile.email}\nPhone: ${profile.countryCode} ${profile.phoneNumber}\n`
    );
    Linking.openURL(`mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.heading}>Profile &amp; Availability</Text>

        {/* Availability Switch */}
        <View style={styles.cardRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>Available for Matching</Text>
            <Text style={styles.cardSub}>Show profile to Affidex Global employers</Text>
          </View>
          <Switch
            value={profile.availableForMatching}
            onValueChange={(v) => updateProfile({ availableForMatching: v })}
            trackColor={{ false: '#CBD5E1', true: COLORS.emerald }}
            thumbColor="#FFFFFF"
          />
        </View>

        {/* Notifications */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Match Notifications</Text>
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>Push Notifications</Text>
            <Switch
              value={profile.pushAlerts}
              onValueChange={(v) => updateProfile({ pushAlerts: v })}
              trackColor={{ false: '#CBD5E1', true: COLORS.emerald }}
            />
          </View>
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>WhatsApp Match Alerts</Text>
            <Switch
              value={profile.whatsappAlerts}
              onValueChange={(v) => updateProfile({ whatsappAlerts: v })}
              trackColor={{ false: '#CBD5E1', true: COLORS.emerald }}
            />
          </View>
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>Email Shortlist Alerts</Text>
            <Switch
              value={profile.emailAlerts}
              onValueChange={(v) => updateProfile({ emailAlerts: v })}
              trackColor={{ false: '#CBD5E1', true: COLORS.emerald }}
            />
          </View>
        </View>

        {/* Account & Play Store Compliance */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Account &amp; NDPA 2023 Data Controls</Text>
          <Text style={styles.infoText}>
            Signed in as {profile.email} ({profile.countryCode} {profile.phoneNumber})
          </Text>

          <TouchableOpacity
            style={styles.actionRow}
            onPress={() => setShowQuickTour(true)}
          >
            <Text style={{ color: '#0284C7', fontSize: 13.5, fontWeight: '800' }}>
              Replay Quick Tour →
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionRow}
            onPress={() => setDeleteModalOpen(true)}
          >
            <Text style={styles.deleteText}>Delete Account &amp; Data →</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.signOutBtn} onPress={signOut}>
            <Text style={styles.signOutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Play Store Compliant Account Deletion Modal -> mailto:hello@affidexglobal.com */}
      <Modal
        visible={deleteModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setDeleteModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <Text style={styles.modalTitle}>Request Account &amp; Data Deletion</Text>
            <Text style={styles.modalDesc}>
              Under NDPA 2023 and Google Play Store policy, email our Data Protection team at{' '}
              <Text style={{ fontWeight: '800', color: '#0369A1' }}>{SUPPORT_EMAIL}</Text> from your
              registered email address to permanently delete your profile, CV, and credentials.
            </Text>

            <TouchableOpacity style={styles.emailBtn} onPress={openDeletionEmail}>
              <Text style={styles.emailBtnText}>Email {SUPPORT_EMAIL} ✉️</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => setDeleteModalOpen(false)}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: 20, gap: 14 },
  heading: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 16,
  },
  card: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 16,
    gap: 10,
  },
  cardTitle: { fontSize: 14, fontWeight: '800', color: COLORS.text },
  cardSub: { fontSize: 12, color: COLORS.muted, marginTop: 2 },
  toggleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  toggleLabel: { fontSize: 13, color: '#334155', fontWeight: '600' },
  infoText: { fontSize: 12, color: COLORS.muted },
  actionRow: { paddingVertical: 8 },
  deleteText: { color: COLORS.rose, fontSize: 13.5, fontWeight: '800' },
  signOutBtn: {
    marginTop: 4,
    backgroundColor: '#F1F5F9',
    paddingVertical: 12,
    borderRadius: 13,
    alignItems: 'center',
  },
  signOutText: { color: COLORS.text, fontSize: 13, fontWeight: '800' },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    justifyContent: 'flex-end',
    padding: 14,
  },
  modalSheet: {
    backgroundColor: COLORS.white,
    borderRadius: 26,
    padding: 22,
    gap: 12,
  },
  modalTitle: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  modalDesc: { fontSize: 13, color: '#475569', lineHeight: 20 },
  emailBtn: {
    backgroundColor: COLORS.rose,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  emailBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  cancelBtn: {
    backgroundColor: '#F1F5F9',
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
  },
  cancelBtnText: { color: '#475569', fontSize: 13.5, fontWeight: '700' },
});
