import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';
import { useTalent } from '../context/TalentContext';

export const MatchesScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { matches, respondToMatch } = useTalent();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.kicker}>GLOBAL EMPLOYER PIPELINE</Text>
        <Text style={styles.heading}>Your Match Offers</Text>
        <Text style={styles.sub}>
          Verified roles from UK, EU, MENA &amp; US startups hiring through affidexglobal.com.
        </Text>

        {matches.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <Text style={{ fontSize: 32 }}>⚡</Text>
            </View>
            <Text style={styles.emptyTitle}>No Employer Matches Yet</Text>
            <Text style={styles.emptyDesc}>
              You’re in the Affidex Global Talent Bank. Once our vetting team reviews your CV and
              matches your profile with an active startup brief, your interview invites will appear
              right here.
            </Text>
            <TouchableOpacity
              style={styles.emptyBtn}
              onPress={() => navigation.navigate('CV Vault')}
            >
              <Text style={styles.emptyBtnText}>Review My CV &amp; Credentials →</Text>
            </TouchableOpacity>
          </View>
        ) : (
          matches.map((m) => (
            <View key={m.id} style={styles.card}>
              <View style={styles.topRow}>
                <View style={styles.matchPill}>
                  <Text style={styles.matchPillText}>{m.matchPercentage}% Match</Text>
                </View>
                <Text style={styles.location}>{m.clientLocation}</Text>
              </View>

              <Text style={styles.roleTitle}>{m.roleTitle}</Text>
              <Text style={styles.clientLabel}>{m.clientLabel}</Text>
              <Text style={styles.brief}>{m.roleBrief}</Text>

              <View style={styles.tagsRow}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>{m.compensationRange}</Text>
                </View>
              </View>

              {m.response === 'Accepted' ? (
                <View style={styles.acceptedBanner}>
                  <Text style={styles.acceptedText}>
                    ✓ Interview Invite Accepted — Affidex team will confirm your slot shortly.
                  </Text>
                </View>
              ) : (
                <View style={styles.btnRow}>
                  <TouchableOpacity
                    style={styles.acceptBtn}
                    onPress={() => respondToMatch(m.id, 'Accepted')}
                  >
                    <Text style={styles.acceptBtnText}>Accept Interview ✓</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.declineBtn}
                    onPress={() => respondToMatch(m.id, 'Declined')}
                  >
                    <Text style={styles.declineBtnText}>Pass</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: 20, gap: 14, paddingBottom: 30 },
  kicker: { color: '#059669', fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  heading: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  sub: { fontSize: 13, color: COLORS.muted, marginBottom: 4 },
  emptyCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 24,
    padding: 26,
    alignItems: 'center',
    gap: 12,
    marginTop: 8,
  },
  emptyIcon: {
    width: 68,
    height: 68,
    borderRadius: 22,
    backgroundColor: '#F0F9FF',
    borderWidth: 1,
    borderColor: '#BAE6FD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: COLORS.navy, textAlign: 'center' },
  emptyDesc: { fontSize: 13, color: COLORS.muted, lineHeight: 20, textAlign: 'center' },
  emptyBtn: {
    marginTop: 6,
    backgroundColor: COLORS.navy,
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderRadius: 14,
  },
  emptyBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  card: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#BAE6FD',
    borderRadius: 20,
    padding: 16,
    gap: 8,
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  matchPill: { backgroundColor: '#DCFCE7', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 99 },
  matchPillText: { color: '#15803D', fontSize: 11, fontWeight: '800' },
  location: { fontSize: 11.5, color: COLORS.muted, fontWeight: '600' },
  roleTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text, marginTop: 2 },
  clientLabel: { fontSize: 12.5, color: '#0369A1', fontWeight: '700' },
  brief: { fontSize: 12.5, color: '#475569', lineHeight: 18 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 },
  tag: { backgroundColor: '#F1F5F9', paddingHorizontal: 9, paddingVertical: 4, borderRadius: 8 },
  tagText: { fontSize: 11, fontWeight: '700', color: '#334155' },
  btnRow: { flexDirection: 'row', gap: 10, marginTop: 8 },
  acceptBtn: {
    flex: 2,
    backgroundColor: COLORS.navy,
    paddingVertical: 12,
    borderRadius: 13,
    alignItems: 'center',
  },
  acceptBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  declineBtn: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    paddingVertical: 12,
    borderRadius: 13,
    alignItems: 'center',
  },
  declineBtnText: { color: '#475569', fontSize: 13, fontWeight: '700' },
  acceptedBanner: {
    marginTop: 8,
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    padding: 12,
    borderRadius: 12,
  },
  acceptedText: { color: '#047857', fontSize: 12, fontWeight: '700' },
});
