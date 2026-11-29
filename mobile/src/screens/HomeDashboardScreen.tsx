import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import { COLORS } from '../constants/theme';
import { useTalent } from '../context/TalentContext';

export const HomeDashboardScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { profile, matches } = useTalent();
  const pendingCount = matches.filter((m) => m.response === 'Pending').length;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Deep Navy Hero Header */}
        <View style={styles.hero}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.kicker}>AFFIDEX TALENT BANK</Text>
              <Text style={styles.greeting}>Welcome, {profile.fullName.split(' ')[0]} 👋</Text>
            </View>
            <Image source={require('../../assets/icon.png')} style={styles.avatarLogo} />
          </View>

          {/* Animated SVG Vetting Ring Card */}
          <View style={styles.vettingCard}>
            <View style={styles.ringWrap}>
              <Svg width={64} height={64} viewBox="0 0 36 36">
                <Circle
                  cx={18}
                  cy={18}
                  r={15}
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth={3}
                />
                <Circle
                  cx={18}
                  cy={18}
                  r={15}
                  fill="none"
                  stroke={COLORS.emerald}
                  strokeWidth={3}
                  strokeDasharray="94.2"
                  strokeDashoffset="0"
                  strokeLinecap="round"
                  rotation="-90"
                  origin="18, 18"
                />
              </Svg>
              <Text style={styles.ringPct}>100%</Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.vettingTitle}>
                Vetted Bank Status: <Text style={{ color: '#6EE7B7' }}>{profile.vettingStatus} ✓</Text>
              </Text>
              <Text style={styles.vettingDesc}>
                Visible to UK, EU, MENA &amp; US startups hiring through affidexglobal.com.
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.body}>
          {/* Live Match Banner */}
          <TouchableOpacity
            style={styles.matchBanner}
            activeOpacity={0.88}
            onPress={() => navigation.navigate('Matches')}
          >
            <View style={styles.matchIconBox}>
              <Text style={{ fontSize: 20 }}>⚡</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.matchBannerTitle}>
                {pendingCount > 0 ? `${pendingCount} New Employer Matches!` : 'Employer Match Pipeline'}
              </Text>
              <Text style={styles.matchBannerSub}>London &amp; Berlin startups · Tap to review</Text>
            </View>
            <Text style={styles.matchBannerLink}>View →</Text>
          </TouchableOpacity>

          {/* Professional Summary Card */}
          <View style={styles.card}>
            <View style={styles.cardRow}>
              <Text style={styles.cardTitle}>Professional Summary</Text>
              <Text style={styles.trackPill}>{profile.track}</Text>
            </View>
            <Text style={styles.summaryText}>{profile.professionalSummary}</Text>
            <View style={styles.metaBlock}>
              <Text style={styles.metaLine}>
                <Text style={styles.metaKey}>Primary Role: </Text>
                {profile.primaryRole}
              </Text>
              <Text style={styles.metaLine}>
                <Text style={styles.metaKey}>Open To: </Text>
                {profile.openToRoles.join(', ')}
              </Text>
              <Text style={styles.metaLine}>
                <Text style={styles.metaKey}>Sectors: </Text>
                {profile.sectorsWorked.join(', ')}
              </Text>
            </View>
          </View>

          {/* Vetting Pipeline Progress */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Affidex Vetting Pipeline</Text>
            <View style={styles.pipelineRow}>
              <Text style={styles.pipeDone}>✓ CV &amp; Docs</Text>
              <Text style={styles.pipeDone}>✓ 70% Hands-On Screen</Text>
              <Text style={styles.pipeActive}>● Match Ready</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { paddingBottom: 28 },
  hero: {
    backgroundColor: COLORS.navy,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 28,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    gap: 16,
  },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  kicker: { color: '#7DD3FC', fontSize: 10.5, fontWeight: '800', letterSpacing: 1.2 },
  greeting: { color: '#FFFFFF', fontSize: 21, fontWeight: '800', marginTop: 2 },
  avatarLogo: { width: 42, height: 42, borderRadius: 21, borderWidth: 1.5, borderColor: 'rgba(56,189,248,0.5)' },
  vettingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.09)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
  },
  ringWrap: { width: 64, height: 64, alignItems: 'center', justifyContent: 'center' },
  ringPct: { position: 'absolute', color: '#6EE7B7', fontSize: 13, fontWeight: '800' },
  vettingTitle: { color: '#FFFFFF', fontSize: 13.5, fontWeight: '800' },
  vettingDesc: { color: '#CBD5E1', fontSize: 12, marginTop: 3, lineHeight: 17 },
  body: { padding: 18, gap: 14 },
  matchBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 15,
    borderRadius: 18,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#A7F3D0',
    elevation: 2,
  },
  matchIconBox: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: 'rgba(16,185,129,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  matchBannerTitle: { fontSize: 14, fontWeight: '800', color: COLORS.text },
  matchBannerSub: { fontSize: 12, color: COLORS.muted, marginTop: 1 },
  matchBannerLink: { color: '#059669', fontSize: 13, fontWeight: '800' },
  card: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 16,
    gap: 10,
  },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 14, fontWeight: '800', color: COLORS.text },
  trackPill: {
    backgroundColor: '#E0F2FE',
    color: '#0369A1',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 99,
    fontSize: 10.5,
    fontWeight: '800',
  },
  summaryText: { fontSize: 12.5, color: '#334155', lineHeight: 19 },
  metaBlock: { gap: 4, paddingTop: 4, borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  metaLine: { fontSize: 12, color: '#475569' },
  metaKey: { fontWeight: '800', color: COLORS.text },
  pipelineRow: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 4 },
  pipeDone: { color: '#059669', fontSize: 11.5, fontWeight: '700' },
  pipeActive: { color: '#0284C7', fontSize: 11.5, fontWeight: '800' },
});
