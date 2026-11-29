import React, { useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Modal,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SUPPORT_EMAIL } from '../constants/theme';
import { useTalent } from '../context/TalentContext';

export const ProfileSettingsScreen: React.FC = () => {
  const { profile, updateProfile, saveFullProfile, signOut, setShowQuickTour } = useTalent();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [errMsg, setErrMsg] = useState('');

  const handleSaveBio = async () => {
    setSavedMsg('');
    setErrMsg('');
    setSaving(true);
    const res = await saveFullProfile();
    setSaving(false);
    if (!res.ok) {
      setErrMsg(res.error || 'Could not save profile changes.');
    } else {
      setSavedMsg('✓ Profile & Professional Summary saved!');
    }
  };

  const openDeletionEmail = () => {
    const subject = encodeURIComponent('Affidex Talent - Account & Data Deletion Request');
    const body = encodeURIComponent(
      `Hello Affidex Global Data Protection Team,\n\nPlease permanently delete my Affidex Talent account, CV, and supporting credentials.\n\nRegistered Name: ${profile.fullName}\nRegistered Email: ${profile.email}\nPhone: ${profile.countryCode} ${profile.phoneNumber}\n`
    );
    Linking.openURL(`mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Profile &amp; Settings</Text>

        {/* Editable Professional Summary & Core Details */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Edit Professional Summary &amp; Role</Text>

          {Boolean(savedMsg) && (
            <View style={styles.okBox}>
              <Text style={styles.okText}>{savedMsg}</Text>
            </View>
          )}
          {Boolean(errMsg) && (
            <View style={styles.errBox}>
              <Text style={styles.errText}>⚠️ {errMsg}</Text>
            </View>
          )}

          <View style={styles.field}>
            <Text style={styles.label}>Full Legal Name</Text>
            <TextInput
              value={profile.fullName}
              onChangeText={(v) => {
                updateProfile({ fullName: v });
                setSavedMsg('');
              }}
              placeholder="Enter your full name"
              placeholderTextColor="#94A3B8"
              style={styles.input}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Primary Role Title</Text>
            <TextInput
              value={profile.primaryRole}
              onChangeText={(v) => {
                updateProfile({ primaryRole: v });
                setSavedMsg('');
              }}
              placeholder="e.g. Senior Backend Engineer or Chartered Accountant"
              placeholderTextColor="#94A3B8"
              style={styles.input}
            />
          </View>

          <View style={styles.field}>
            <View style={styles.rowBetween}>
              <Text style={styles.label}>Professional Summary / Bio</Text>
              <Text style={styles.counter}>{profile.professionalSummary.length}/400</Text>
            </View>
            <TextInput
              value={profile.professionalSummary}
              onChangeText={(v) => {
                updateProfile({ professionalSummary: v.slice(0, 400) });
                setSavedMsg('');
              }}
              placeholder="Write 2–3 sentences about your experience, tools/certifications, and remote readiness..."
              placeholderTextColor="#94A3B8"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              style={[styles.input, { minHeight: 96 }]}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>City</Text>
            <TextInput
              value={profile.city}
              onChangeText={(v) => {
                updateProfile({ city: v });
                setSavedMsg('');
              }}
              placeholder="e.g. Lagos, Abuja, Uyo, Accra"
              placeholderTextColor="#94A3B8"
              style={styles.input}
            />
          </View>

          <TouchableOpacity
            style={[styles.saveBtn, saving && { opacity: 0.7 }]}
            onPress={handleSaveBio}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.saveBtnText}>Save Profile Changes ✓</Text>
            )}
          </TouchableOpacity>
        </View>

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

          <TouchableOpacity style={styles.actionRow} onPress={() => setShowQuickTour(true)}>
            <Text style={{ color: '#0284C7', fontSize: 13.5, fontWeight: '800' }}>
              Replay Quick Tour →
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionRow} onPress={() => setDeleteModalOpen(true)}>
            <Text style={styles.deleteText}>Delete Account &amp; Data →</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.signOutBtn} onPress={signOut}>
            <Text style={styles.signOutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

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
  scroll: { padding: 20, gap: 14, paddingBottom: 36 },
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
  cardTitle: { fontSize: 14.5, fontWeight: '800', color: COLORS.text },
  cardSub: { fontSize: 12, color: COLORS.muted, marginTop: 2 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  field: { gap: 4 },
  label: { fontSize: 12, fontWeight: '700', color: '#475569' },
  counter: { fontSize: 11, color: '#94A3B8', fontWeight: '600' },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 13,
    paddingHorizontal: 13,
    paddingVertical: 11,
    fontSize: 13.5,
    color: COLORS.text,
  },
  saveBtn: {
    backgroundColor: COLORS.navy,
    paddingVertical: 13,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 4,
  },
  saveBtnText: { color: '#FFFFFF', fontSize: 13.5, fontWeight: '800' },
  okBox: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    borderRadius: 10,
    padding: 10,
  },
  okText: { color: '#047857', fontSize: 12, fontWeight: '700' },
  errBox: {
    backgroundColor: '#FFF1F2',
    borderWidth: 1,
    borderColor: '#FECDD3',
    borderRadius: 10,
    padding: 10,
  },
  errText: { color: '#BE123C', fontSize: 12, fontWeight: '700' },
  toggleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  toggleLabel: { fontSize: 13, color: '#334155', fontWeight: '600' },
  infoText: { fontSize: 12, color: COLORS.muted },
  actionRow: { paddingVertical: 6 },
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
