import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AFRICAN_COUNTRIES } from '../constants/roles';
import { COLORS } from '../constants/theme';
import { useTalent } from '../context/TalentContext';

export const RegisterContactScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { profile, updateProfile } = useTalent();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.stepLabel}>Step 1 of 3</Text>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: '33%' }]} />
        </View>

        <Text style={styles.heading}>Contact &amp; Location</Text>
        <Text style={styles.sub}>
          Our vetting team and global employers reach out via your verified phone and email.
        </Text>

        <View style={styles.field}>
          <Text style={styles.label}>Full Legal Name</Text>
          <TextInput
            value={profile.fullName}
            onChangeText={(v) => updateProfile({ fullName: v })}
            placeholder="e.g. Chinedu Okafor"
            style={styles.input}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Email Address</Text>
          <TextInput
            value={profile.email}
            onChangeText={(v) => updateProfile({ email: v })}
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Select Country &amp; Dial Code</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 8 }}>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {AFRICAN_COUNTRIES.map((c) => {
                const active = profile.country === c.name;
                return (
                  <TouchableOpacity
                    key={c.name}
                    onPress={() =>
                      updateProfile({ country: c.name, countryCode: c.dial, timezone: c.tz })
                    }
                    style={[styles.countryChip, active && styles.countryChipActive]}
                  >
                    <Text style={[styles.countryChipText, active && { color: '#FFFFFF' }]}>
                      {c.flag} {c.name} ({c.dial})
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Phone Number (WhatsApp &amp; Calls)</Text>
          <View style={styles.phoneRow}>
            <View style={styles.dialBox}>
              <Text style={styles.dialText}>{profile.countryCode}</Text>
            </View>
            <TextInput
              value={profile.phoneNumber}
              onChangeText={(v) => updateProfile({ phoneNumber: v })}
              placeholder="803 456 7890"
              keyboardType="phone-pad"
              style={[styles.input, { flex: 1, marginTop: 0 }]}
            />
          </View>
        </View>

        <View style={styles.gridRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>City</Text>
            <TextInput
              value={profile.city}
              onChangeText={(v) => updateProfile({ city: v })}
              placeholder="Lagos"
              style={styles.input}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Timezone</Text>
            <TextInput
              value={profile.timezone}
              onChangeText={(v) => updateProfile({ timezone: v })}
              style={styles.input}
            />
          </View>
        </View>

        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => navigation.navigate('RegisterRoles')}
        >
          <Text style={styles.nextBtnText}>Continue to Roles &amp; Bio →</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: 22, gap: 14 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  backText: { color: COLORS.muted, fontSize: 13, fontWeight: '700' },
  stepLabel: { color: '#0284C7', fontSize: 12.5, fontWeight: '800' },
  progressTrack: { height: 6, backgroundColor: COLORS.border, borderRadius: 99, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: COLORS.cyan, borderRadius: 99 },
  heading: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  sub: { fontSize: 13, color: COLORS.muted, lineHeight: 19 },
  field: { gap: 4 },
  label: { fontSize: 12, fontWeight: '700', color: '#475569' },
  input: {
    marginTop: 4,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.text,
  },
  countryChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 99,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  countryChipActive: { backgroundColor: COLORS.navy, borderColor: COLORS.navy },
  countryChipText: { fontSize: 12, fontWeight: '700', color: COLORS.text },
  phoneRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  dialBox: {
    paddingHorizontal: 14,
    justifyContent: 'center',
    backgroundColor: '#E2E8F0',
    borderRadius: 14,
  },
  dialText: { fontWeight: '800', color: COLORS.navy, fontSize: 13.5 },
  gridRow: { flexDirection: 'row', gap: 10 },
  nextBtn: {
    marginTop: 8,
    backgroundColor: COLORS.navy,
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
  },
  nextBtnText: { color: '#FFFFFF', fontSize: 14.5, fontWeight: '800' },
});
