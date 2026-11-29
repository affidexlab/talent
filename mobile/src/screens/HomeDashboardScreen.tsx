import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import { QuickTourModal } from '../components/QuickTourModal';
import { COLORS } from '../constants/theme';
import { useTalent } from '../context/TalentContext';

export const HomeDashboardScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { profile, matches, showQuickTour, setShowQuickTour } = useTalent();

  const rawName = (profile.fullName || '').trim();
  const fallbackHandle = (profile.email || '').split('@')[0] || 'There';
  const firstName = rawName ? rawName.split(/\s+/)[0] : fallbackHandle;
  const initials = (rawName || fallbackHandle)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  // Dynamic real profile completion score
  const checks = [
    Boolean(profile.fullName && profile.phoneNumber),
    Boolean(profile.primaryRole || profile.openToRoles.length > 0),
    Boolean(profile.sectorsWorked.length > 0),
    Boolean(profile.professionalSummary.trim().length >= 20),
    Boolean(profile.cvFileName),
  ];
  const completedCount = checks.filter(Boolean).length;
  const pct = Math.round((completedCount / checks.length) * 100);
  const circumference = 94.2;
  const dashOffset = circumference - (circumference * pct) / 100;

  const pendingMatches = matches.filter((m) => m.response === 'Pending').length;
  const stageIdx =
    profile.vettingStatus === 'Vetted' || profile.vettingStatus === 'Placed'
      ? 2
      : profile.vettingStatus === 'Screening'
      ? 1
      : 0;

  const nextAction = !profile.cvFileName
    ? {
        title: 'Upload Your Resume / CV',
        desc: 'Adding your CV unlocks Affidex Global’s 70% hands-on vetting review.',
        cta: 'Open CV Vault →',
        target: 'CV Vault',
      }
    : !profile.professionalSummary.trim()
    ? {
        title: 'Add Your Professional Summary',
        desc: 'A crisp 2–3 sentence bio helps global CTOs & hiring leads shortlist you faster.',
        cta: 'Complete Profile →',
        target: 'Profile',
      }
    : {
        title: 'You’re Live in the Talent Bank',
        desc: 'Keep your availability ON. We’ll notify you via Push, WhatsApp & Email on every match.',
        cta: 'Check Matches →',
        target: 'Matches',
      };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Executive Gradient Hero */}
        <LinearGradient colors={[COLORS.navyDeep, COLORS.navy, COLORS.navyMid]} style={styles.hero}>
          <View style={styles.heroHeader}>
            <View style={styles.userRow}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarText}>{initials}</Text>
              </View>
              <View>
                <Text style={styles.kicker}>AFFIDEX TALENT BANK</Text>
                <Text style={styles.greeting}>Hi, {firstName}</Text>
              </View>
            </View>

            <TouchableOpacity
              onPress={() => setShowQuickTour(true)}
              style={styles.tourPill}
            >
              <Text style={styles.tourPillText}>? Tour</Text>
            </TouchableOpacity>
          </View>

          {/* Profile Readiness Glass Card */}
          <View style={styles.heroCard}>
            <View style={styles.ringWrap}>
              <Svg width={66} height={66} viewBox="0 0 36 36">
                <Circle
                  cx={18}
                  cy={18}
                  r={15}
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth={3.2}
                />
                <Circle
                  cx={18}
                  cy={18}
                  r={15}
                  fill="none"
                  stroke={pct === 100 ? COLORS.emerald : COLORS.cyan}
                  strokeWidth={3.2}
                  strokeDasharray={`${circumference}`}
                  strokeDashoffset={`${dashOffset}`}
                  strokeLinecap="round"
                  rotation="-90"
                  origin="18, 18"
                />
              </Svg>
              <Text style={styles.ringPct}>{pct}%</Text>
            </View>

            <View style={{ flex: 1, gap: 4 }}>
              <View style={styles.statusPill}>
                <View
                  style={[
                    styles.statusDot,
                    { backgroundColor: stageIdx === 2 ? COLORS.emerald : COLORS.cyan },
                  ]}
                />
                <Text style={styles.statusPillText}>Status: {profile.vettingStatus}</Text>
              </View>
              <Text style={styles.heroCardTitle}>
                {pct === 100 ? 'Profile Ready for Global Matching' : 'Finish Your Talent Profile'}
              </Text>
              <Text style={styles.heroCardSub}>
                {profile.city ? `${profile.city}, ${profile.country}` : profile.country} ·{' '}
                {profile.timezone}
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* Main Content */}
        <View style={styles.body}>
          {/* 3 Clean Metric Tiles */}
          <View style={styles.statsRow}>
            <View style={styles.statTile}>
              <Text style={styles.statNum}>{profile.openToRoles.length}</Text>
              <Text style={styles.statLabel}>Open Roles</Text>
            </View>
            <View style={styles.statTile}>
              <Text style={styles.statNum}>{profile.credentials.length}</Text>
              <Text style={styles.statLabel}>Credentials</Text>
            </View>
            <TouchableOpacity
              style={[styles.statTile, pendingMatches > 0 && styles.statTileHighlight]}
              onPress={() => navigation.navigate('Matches')}
            >
              <Text style={[styles.statNum, pendingMatches > 0 && { color: COLORS.emerald }]}>
                {matches.length}
              </Text>
              <Text style={styles.statLabel}>Matches</Text>
            </TouchableOpacity>
          </View>

          {/* Dynamic Next Action Banner */}
          <TouchableOpacity
            style={styles.actionCard}
            activeOpacity={0.88}
            onPress={() => navigation.navigate(nextAction.target)}
          >
            <View style={styles.actionLeft}>
              <Text style={styles.actionKicker}>RECOMMENDED NEXT STEP</Text>
              <Text style={styles.actionTitle}>{nextAction.title}</Text>
              <Text style={styles.actionDesc}>{nextAction.desc}</Text>
            </View>
            <View style={styles.actionBtn}>
              <Text style={styles.actionBtnText}>{nextAction.cta}</Text>
            </View>
          </TouchableOpacity>

          {/* Clean 3-Stage Vetting Stepper */}
          <View style={styles.card}>
            <View style={styles.cardHead}>
              <Text style={styles.cardTitle}>Vetting Journey</Text>
              <Image source={require('../../assets/icon.png')} style={styles.miniLogo} />
            </View>
            <View style={styles.stepperRow}>
              {[
                { label: 'Profile & CV', done: pct >= 80 },
                { label: 'Hands-On Screen', done: stageIdx >= 1 },
                { label: 'Vetted Bank', done: stageIdx >= 2 },
              ].map((s, idx) => (
                <View key={s.label} style={styles.stepItem}>
                  <View style={[styles.stepCircle, s.done && styles.stepCircleDone]}>
                    <Text style={[styles.stepNum, s.done && { color: '#FFFFFF' }]}>
                      {s.done ? '✓' : idx + 1}
                    </Text>
                  </View>
                  <Text style={[styles.stepText, s.done && { color: COLORS.navy, fontWeight: '800' }]}>
                    {s.label}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Clean Profile Snapshot */}
          <View style={styles.card}>
            <View style={styles.cardHead}>
              <Text style={styles.cardTitle}>Your Talent Snapshot</Text>
              <Text style={styles.trackTag}>{profile.track}</Text>
            </View>

            <Text style={styles.roleHeadline}>
              {profile.primaryRole || 'No primary role set yet'}
            </Text>

            {Boolean(profile.professionalSummary) && (
              <Text style={styles.summaryText}>{profile.professionalSummary}</Text>
            )}

            {profile.openToRoles.length > 0 && (
              <View style={styles.tagWrap}>
                {profile.openToRoles.slice(0, 6).map((r) => (
                  <View key={r} style={styles.roleChip}>
                    <Text style={styles.roleChipText}>{r}</Text>
                  </View>
                ))}
              </View>
            )}

            {profile.sectorsWorked.length > 0 && (
              <View style={styles.tagWrap}>
                {profile.sectorsWorked.slice(0, 6).map((s) => (
                  <View key={s} style={styles.sectorChip}>
                    <Text style={styles.sectorChipText}>{s}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      <QuickTourModal visible={showQuickTour} onClose={() => setShowQuickTour(false)} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { paddingBottom: 32 },
  hero: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 26,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    gap: 18,
  },
  heroHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  userRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: 'rgba(56,189,248,0.22)',
    borderWidth: 1.5,
    borderColor: 'rgba(125,211,252,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  kicker: { color: '#7DD3FC', fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
  greeting: { color: '#FFFFFF', fontSize: 21, fontWeight: '800' },
  tourPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 99,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  tourPillText: { color: '#FFFFFF', fontSize: 11.5, fontWeight: '700' },
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(125,211,252,0.22)',
  },
  ringWrap: { width: 66, height: 66, alignItems: 'center', justifyContent: 'center' },
  ringPct: { position: 'absolute', color: '#FFFFFF', fontSize: 13.5, fontWeight: '800' },
  statusPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  statusPillText: { color: '#E2E8F0', fontSize: 10.5, fontWeight: '700' },
  heroCardTitle: { color: '#FFFFFF', fontSize: 14.5, fontWeight: '800' },
  heroCardSub: { color: '#94A3B8', fontSize: 11.5, fontWeight: '600' },
  body: { padding: 18, gap: 14 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statTile: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
    gap: 2,
  },
  statTileHighlight: { borderColor: '#6EE7B7', backgroundColor: '#F0FDF4' },
  statNum: { fontSize: 20, fontWeight: '800', color: COLORS.navy },
  statLabel: { fontSize: 11, fontWeight: '700', color: COLORS.muted },
  actionCard: {
    backgroundColor: '#F0F9FF',
    borderWidth: 1,
    borderColor: '#BAE6FD',
    borderRadius: 20,
    padding: 16,
    gap: 10,
  },
  actionLeft: { gap: 4 },
  actionKicker: { color: '#0284C7', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  actionTitle: { fontSize: 15.5, fontWeight: '800', color: COLORS.navy },
  actionDesc: { fontSize: 12.5, color: '#334155', lineHeight: 18 },
  actionBtn: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.navy,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 12,
  },
  actionBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
  card: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    padding: 16,
    gap: 12,
  },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 14.5, fontWeight: '800', color: COLORS.text },
  miniLogo: { width: 22, height: 22, borderRadius: 6 },
  stepperRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  stepItem: { flex: 1, alignItems: 'center', gap: 6 },
  stepCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircleDone: { backgroundColor: COLORS.emerald, borderColor: COLORS.emerald },
  stepNum: { fontSize: 12, fontWeight: '800', color: '#64748B' },
  stepText: { fontSize: 11, fontWeight: '600', color: COLORS.muted, textAlign: 'center' },
  trackTag: {
    backgroundColor: '#E0F2FE',
    color: '#0369A1',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 99,
    fontSize: 10.5,
    fontWeight: '800',
  },
  roleHeadline: { fontSize: 16, fontWeight: '800', color: COLORS.navy },
  summaryText: { fontSize: 12.5, color: '#475569', lineHeight: 19 },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  roleChip: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 99,
  },
  roleChipText: { fontSize: 11, fontWeight: '700', color: COLORS.navy },
  sectorChip: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 99,
  },
  sectorChipText: { fontSize: 11, fontWeight: '700', color: '#047857' },
});
