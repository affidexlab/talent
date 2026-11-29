import React, { useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';
import { useTalent } from '../context/TalentContext';

export const RegisterVaultScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { profile, isAuthenticated, updateProfile, addCredential, saveFullProfile } = useTalent();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [savedNotice, setSavedNotice] = useState('');

  const pickCV = async () => {
    const res = await DocumentPicker.getDocumentAsync({
      type: [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      ],
    });
    if (!res.canceled && res.assets?.[0]) {
      updateProfile({ cvFileName: res.assets[0].name, cvFileUrl: res.assets[0].uri });
      setError('');
    }
  };

  const pickCredential = async () => {
    const res = await DocumentPicker.getDocumentAsync({ type: ['application/pdf', 'image/*'] });
    if (!res.canceled && res.assets?.[0]) {
      await addCredential({
        id: `cred-${Date.now()}`,
        title: res.assets[0].name.replace(/\.[^/.]+$/, ''),
        issuer: 'Uploaded Certificate',
        fileName: res.assets[0].name,
        fileUrl: res.assets[0].uri,
        verified: false,
      });
    }
  };

  const handleSave = async () => {
    setError('');
    setSavedNotice('');
    if (!profile.cvFileName) {
      setError('Please upload your Resume / CV (PDF or DOCX) before submitting.');
      return;
    }
    setSaving(true);
    const res = await saveFullProfile();
    setSaving(false);
    if (!res.ok) {
      setError(res.error || 'Could not save profile. Please try again.');
      return;
    }
    if (isAuthenticated) {
      setSavedNotice('✓ Your CV Vault & profile have been updated.');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {!isAuthenticated && (
          <>
            <View style={styles.topRow}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Text style={styles.backText}>← Back</Text>
              </TouchableOpacity>
              <Text style={styles.stepLabel}>Step 4 of 4</Text>
            </View>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: '100%' }]} />
            </View>
          </>
        )}

        <Text style={styles.heading}>CV &amp; Credentials Vault</Text>
        <Text style={styles.sub}>
          Upload your latest Resume/CV and supporting certificates (ICAN/ACCA, PMP, Microsoft/AWS,
          Degrees) to fast-track vetting.
        </Text>

        {Boolean(error) && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>⚠️ {error}</Text>
          </View>
        )}

        {Boolean(savedNotice) && (
          <View style={styles.okBox}>
            <Text style={styles.okText}>{savedNotice}</Text>
          </View>
        )}

        <TouchableOpacity style={styles.cvBox} onPress={pickCV} activeOpacity={0.85}>
          <View style={styles.pdfBadge}>
            <Text style={styles.pdfText}>{profile.cvFileName ? 'PDF' : '↑'}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.cvFileName}>
              {profile.cvFileName || 'Tap to upload your Resume / CV'}
            </Text>
            <Text style={styles.cvStatus}>
              {profile.cvFileName ? '✓ Attached & ready to submit' : 'PDF or DOCX accepted'}
            </Text>
          </View>
          <Text style={styles.replaceText}>{profile.cvFileName ? 'Replace' : 'Browse'}</Text>
        </TouchableOpacity>

        <View style={styles.secHeader}>
          <Text style={styles.label}>Supporting Credentials ({profile.credentials.length})</Text>
          <TouchableOpacity onPress={pickCredential}>
            <Text style={styles.addCertText}>+ Upload Cert</Text>
          </TouchableOpacity>
        </View>

        {profile.credentials.length === 0 ? (
          <View style={styles.emptyCred}>
            <Text style={styles.emptyCredText}>
              No certificates uploaded yet. Tap “+ Upload Cert” to add degrees, ICAN/ACCA, PMP, or
              cloud certifications.
            </Text>
          </View>
        ) : (
          profile.credentials.map((c) => (
            <View key={c.id} style={styles.credCard}>
              <View style={{ flex: 1 }}>
                <Text style={styles.credTitle}>{c.title}</Text>
                <Text style={styles.credMeta}>
                  {c.issuer} · {c.fileName}
                </Text>
              </View>
              <View style={styles.uploadedPill}>
                <Text style={styles.uploadedPillText}>{c.verified ? 'Verified' : 'Uploaded'}</Text>
              </View>
            </View>
          ))
        )}

        <View style={styles.field}>
          <Text style={styles.label}>LinkedIn Profile URL</Text>
          <TextInput
            value={profile.linkedinUrl}
            onChangeText={(v) => updateProfile({ linkedinUrl: v })}
            placeholder="https://linkedin.com/in/your-profile"
            placeholderTextColor="#94A3B8"
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>GitHub / Portfolio URL (Optional)</Text>
          <TextInput
            value={profile.portfolioUrl}
            onChangeText={(v) => updateProfile({ portfolioUrl: v })}
            placeholder="https://github.com/your-handle"
            placeholderTextColor="#94A3B8"
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <TouchableOpacity
          style={[styles.submitBtn, saving && { opacity: 0.7 }]}
          onPress={handleSave}
          disabled={saving}
        >
          {saving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.submitBtnText}>
              {isAuthenticated ? 'Save CV Vault Changes ✓' : 'Complete & Enter Talent Bank ✓'}
            </Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: 22, gap: 14, paddingBottom: 36 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  backText: { color: COLORS.muted, fontSize: 13, fontWeight: '700' },
  stepLabel: { color: '#0284C7', fontSize: 12.5, fontWeight: '800' },
  progressTrack: { height: 6, backgroundColor: COLORS.border, borderRadius: 99, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: COLORS.emerald, borderRadius: 99 },
  heading: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  sub: { fontSize: 13, color: COLORS.muted, lineHeight: 19 },
  errorBox: {
    backgroundColor: '#FFF1F2',
    borderWidth: 1,
    borderColor: '#FECDD3',
    borderRadius: 12,
    padding: 12,
  },
  errorText: { color: '#BE123C', fontSize: 12.5, fontWeight: '700' },
  okBox: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    borderRadius: 12,
    padding: 12,
  },
  okText: { color: '#047857', fontSize: 12.5, fontWeight: '700' },
  cvBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 18,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: COLORS.cyan,
    backgroundColor: '#F0F9FF',
  },
  pdfBadge: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.cyan,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pdfText: { color: '#FFFFFF', fontWeight: '800', fontSize: 13 },
  cvFileName: { fontSize: 13.5, fontWeight: '800', color: COLORS.text },
  cvStatus: { fontSize: 11.5, fontWeight: '700', color: '#059669', marginTop: 2 },
  replaceText: { color: '#0284C7', fontSize: 12.5, fontWeight: '800' },
  secHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  label: { fontSize: 12, fontWeight: '700', color: '#475569' },
  addCertText: { color: '#0284C7', fontSize: 12.5, fontWeight: '800' },
  emptyCred: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 14,
  },
  emptyCredText: { fontSize: 12, color: COLORS.muted, lineHeight: 18 },
  credCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 14,
  },
  credTitle: { fontSize: 13, fontWeight: '800', color: COLORS.text },
  credMeta: { fontSize: 11.5, color: COLORS.muted, marginTop: 2 },
  uploadedPill: { backgroundColor: '#DCFCE7', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 99 },
  uploadedPillText: { color: '#15803D', fontSize: 10.5, fontWeight: '800' },
  field: { gap: 4 },
  input: {
    marginTop: 4,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 13.5,
    color: COLORS.text,
  },
  submitBtn: {
    marginTop: 8,
    backgroundColor: COLORS.emerald,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  submitBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
});
