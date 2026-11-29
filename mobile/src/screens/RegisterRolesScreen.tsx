import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ROLE_CATALOG, SECTOR_LIST, TrackType } from '../constants/roles';
import { COLORS } from '../constants/theme';
import { useTalent } from '../context/TalentContext';

export const RegisterRolesScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { profile, updateProfile } = useTalent();
  const [search, setSearch] = useState('');

  const toggleRole = (role: string) => {
    const exists = profile.openToRoles.includes(role);
    const next = exists
      ? profile.openToRoles.filter((r) => r !== role)
      : [...profile.openToRoles, role];
    updateProfile({ openToRoles: next });
  };

  const toggleSector = (sec: string) => {
    const exists = profile.sectorsWorked.includes(sec);
    const next = exists
      ? profile.sectorsWorked.filter((s) => s !== sec)
      : [...profile.sectorsWorked, sec];
    updateProfile({ sectorsWorked: next });
  };

  const categories = ROLE_CATALOG[profile.track];
  const q = search.trim().toLowerCase();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.stepLabel}>Step 3 of 4</Text>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: '75%' }]} />
        </View>

        <Text style={styles.heading}>Roles, Bio &amp; Sectors</Text>
        <Text style={styles.sub}>
          Choose your track, write a brief professional summary, select all roles you are open to, and pick sectors you’ve worked in.
        </Text>

        {/* Track Switch */}
        <View style={styles.trackSwitch}>
          {(['Tech & Engineering', 'Non-Tech & Ops'] as TrackType[]).map((tr) => {
            const active = profile.track === tr;
            return (
              <TouchableOpacity
                key={tr}
                onPress={() => {
                  updateProfile({ track: tr });
                  setSearch('');
                }}
                style={[styles.trackBtn, active && styles.trackBtnActive]}
              >
                <Text style={[styles.trackBtnText, active && { color: COLORS.navy }]}>
                  {tr} ({tr === 'Tech & Engineering' ? '42' : '36'})
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Primary Role */}
        <View style={styles.field}>
          <Text style={styles.label}>Primary Role Title</Text>
          <TextInput
            value={profile.primaryRole}
            onChangeText={(v) => updateProfile({ primaryRole: v })}
            placeholder="e.g. Senior Accountant (ICAN) or Backend Engineer"
            style={styles.input}
          />
        </View>

        {/* Professional Summary */}
        <View style={styles.field}>
          <View style={styles.topRow}>
            <Text style={styles.label}>Professional Summary / Bio</Text>
            <Text style={styles.counter}>{profile.professionalSummary.length}/400</Text>
          </View>
          <TextInput
            value={profile.professionalSummary}
            onChangeText={(v) => updateProfile({ professionalSummary: v.slice(0, 400) })}
            placeholder="Summarize your years of experience, key tools/certifications, and achievements..."
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            style={[styles.input, { minHeight: 96 }]}
          />
        </View>

        {/* Search Roles */}
        <View style={styles.field}>
          <Text style={styles.label}>
            Roles I Am Open To ({profile.openToRoles.length} selected)
          </Text>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder={`Search ${profile.track} roles (e.g. DevOps, Accountant, PM)...`}
            placeholderTextColor="#94A3B8"
            style={styles.input}
          />
        </View>

        {categories.map((group) => {
          const filtered = group.roles.filter((r) => !q || r.toLowerCase().includes(q));
          if (!filtered.length) return null;
          return (
            <View key={group.category} style={styles.catBlock}>
              <Text style={styles.catTitle}>{group.category}</Text>
              <View style={styles.chipsWrap}>
                {filtered.map((role) => {
                  const selected = profile.openToRoles.includes(role);
                  return (
                    <TouchableOpacity
                      key={role}
                      onPress={() => toggleRole(role)}
                      style={[styles.chip, selected && styles.chipSelected]}
                    >
                      <Text style={[styles.chipText, selected && { color: '#FFFFFF' }]}>
                        {selected ? '✓ ' : '+ '}
                        {role}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          );
        })}

        {/* Industry Sectors */}
        <View style={styles.catBlock}>
          <Text style={styles.label}>
            Sectors Worked In Before ({profile.sectorsWorked.length} selected)
          </Text>
          <View style={[styles.chipsWrap, { marginTop: 8 }]}>
            {SECTOR_LIST.map((sec) => {
              const selected = profile.sectorsWorked.includes(sec);
              return (
                <TouchableOpacity
                  key={sec}
                  onPress={() => toggleSector(sec)}
                  style={[styles.chip, selected && styles.sectorSelected]}
                >
                  <Text style={[styles.chipText, selected && { color: '#FFFFFF' }]}>
                    {selected ? '✓ ' : ''}
                    {sec}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => navigation.navigate('RegisterVault')}
        >
          <Text style={styles.nextBtnText}>Continue to CV &amp; Credentials →</Text>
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
  progressFill: { height: '100%', backgroundColor: COLORS.cyan, borderRadius: 99 },
  heading: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  sub: { fontSize: 13, color: COLORS.muted, lineHeight: 19 },
  trackSwitch: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    padding: 4,
    borderRadius: 14,
    gap: 6,
  },
  trackBtn: { flex: 1, paddingVertical: 10, borderRadius: 11, alignItems: 'center' },
  trackBtnActive: { backgroundColor: COLORS.white, elevation: 2 },
  trackBtnText: { fontSize: 12, fontWeight: '800', color: '#475569' },
  field: { gap: 4 },
  label: { fontSize: 12, fontWeight: '700', color: '#475569' },
  counter: { fontSize: 11, color: '#94A3B8', fontWeight: '600' },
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
  catBlock: { gap: 6 },
  catTitle: { fontSize: 11, fontWeight: '800', color: '#0369A1', textTransform: 'uppercase', letterSpacing: 0.6 },
  chipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  chip: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 99,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipSelected: { backgroundColor: COLORS.navy, borderColor: COLORS.navy },
  sectorSelected: { backgroundColor: COLORS.emerald, borderColor: COLORS.emerald },
  chipText: { fontSize: 11.5, fontWeight: '700', color: '#475569' },
  nextBtn: {
    marginTop: 8,
    backgroundColor: COLORS.navy,
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
  },
  nextBtnText: { color: '#FFFFFF', fontSize: 14.5, fontWeight: '800' },
});
