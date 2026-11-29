import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';
import { useTalent } from '../context/TalentContext';

export const RegisterVaultScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { profile, updateProfile, addCredential, completeRegistration } = useTalent();

  const pickCV = async () => {
    const res = await DocumentPicker.getDocumentAsync({
      type: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
    });
    if (!res.canceled && res.assets?.[0]) {
      updateProfile({ cvFileName: res.assets[0].name });
    }
  };

  const pickCredential = async () => {
    const res = await DocumentPicker.getDocumentAsync({ type: ['application/pdf', 'image/*'] });
    if (!res.canceled && res.assets?.[0]) {
      addCredential({
        id: `cred-${Date.now()}`,
        title: res.assets[0].name.replace(/\.[^/.]+$/, ''),
        issuer: 'Uploaded Credential',
        fileName: res.assets[0].name,
        verified: false,
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.stepLabel}>Step 3 of 3</Text>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: '100%' }]} />
        </View>

        <Text style={styles.heading}>CV &amp; Credentials Vault</Text>
        <Text style={styles.sub}>
          Upload your latest Resume/CV and supporting certificates (ICAN/ACCA, PMP, Microsoft/AWS, Degrees) to fast-track vetting.
        </Text>

        {/* CV Upload Card */}
        <TouchableOpacity style={styles.cvBox} onPress={pickCV} activeOpacity={0.85}>
          <View style={styles.pdfBadge}>
            <Text style={styles.pdfText}>PDF</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.cvFileName}>{profile.cvFileName || 'Tap to upload Resume / CV'}</Text>
            <Text style={styles.cvStatus}>✓ Ready for Affidex Global Talent Bank</Text>
          </View>
          <Text style={styles.replaceText}>Replace</Text>
        </TouchableOpacity>

        {/* Supporting Credentials */}
        <View style={styles.secHeader}>
          <Text style={styles.label}>Supporting Credentials ({profile.credentials.length})</Text>
          <TouchableOpacity onPress={pickCredential}>
            <Text style={styles.addCertText}>+ Upload Cert</Text>
          </TouchableOpacity>
        </View>

        {profile.credentials.map((c) => (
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
        ))}

        {/* Profile Links */}
        <View style={styles.field}>
          <Text style={styles.label}>LinkedIn Profile URL</Text>
          <TextInput
            value={profile.linkedinUrl}
            onChangeText={(v) => updateProfile({ linkedinUrl: v })}
            placeholder="https://linkedin.com/in/..."
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>GitHub / Portfolio URL (Optional)</Text>
          <TextInput
            value={profile.portfolioUrl}
            onChangeText={(v) => updateProfile({ portfolioUrl: v })}
            placeholder="https://github.com/..."
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <TouchableOpacity style={styles.submitBtn} onPress={completeRegistration}>
          <Text style={styles.submitBtnText}>Submit to Affidex Talent Bank ✓</Text>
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
  pdfText: { color: '#FFFFFF', fontWeight: '800', fontSize: 12 },
  cvFileName: { fontSize: 13.5, fontWeight: '800', color: COLORS.text },
  cvStatus: { fontSize: 11.5, fontWeight: '700', color: '#059669', marginTop: 2 },
  replaceText: { color: '#0284C7', fontSize: 12.5, fontWeight: '800' },
  secHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  label: { fontSize: 12, fontWeight: '700', color: '#475569' },
  addCertText: { color: '#0284C7', fontSize: 12.5, fontWeight: '800' },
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
