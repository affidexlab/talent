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
import { SafeAreaView } from 'react-native-safe-area-context';
import { AFRICAN_COUNTRIES } from '../constants/roles';
import { COLORS } from '../constants/theme';
import { useTalent } from '../context/TalentContext';

export const RegisterContactScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { profile, updateProfile, signUpWithEmail } = useTalent();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    setError('');
    if (!profile.fullName.trim() || profile.fullName.trim().length < 2) {
      setError('Please enter your full legal name.');
      return;
    }
    if (!profile.email.trim() || !profile.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!profile.phoneNumber.trim() || profile.phoneNumber.trim().length < 7) {
      setError('Please enter a valid WhatsApp/contact phone number.');
      return;
    }
    if (!profile.city.trim()) {
      setError('Please enter your current city.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
      setError('Password must include at least 1 uppercase letter and 1 number.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    const res = await signUpWithEmail(profile.email, password);
    setLoading(false);

    if (!res.ok) {
      setError(res.error || 'Could not create account. Please check your details.');
      return;
    }

    if (res.needsVerification) {
      navigation.navigate('VerifyEmail', { email: profile.email.trim().toLowerCase() });
    } else {
      navigation.navigate('RegisterRoles');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.stepLabel}>Step 1 of 4</Text>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: '25%' }]} />
        </View>

        <Text style={styles.heading}>Create Your Account</Text>
        <Text style={styles.sub}>
          We’ll send a 6-digit verification code to confirm your email before completing your Talent Bank profile.
        </Text>

        {Boolean(error) && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>⚠️ {error}</Text>
          </View>
        )}

        <View style={styles.field}>
          <Text style={styles.label}>Full Legal Name</Text>
          <TextInput
            value={profile.fullName}
            onChangeText={(v) => {
              updateProfile({ fullName: v });
              setError('');
            }}
            placeholder="Enter your full name"
            placeholderTextColor="#94A3B8"
            style={styles.input}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Email Address</Text>
          <TextInput
            value={profile.email}
            onChangeText={(v) => {
              updateProfile({ email: v });
              setError('');
            }}
            placeholder="you@example.com"
            placeholderTextColor="#94A3B8"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Country &amp; Dial Code</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 6 }}>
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
              onChangeText={(v) => {
                updateProfile({ phoneNumber: v });
                setError('');
              }}
              placeholder="803 456 7890"
              placeholderTextColor="#94A3B8"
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
              onChangeText={(v) => {
                updateProfile({ city: v });
                setError('');
              }}
              placeholder="e.g. Lagos"
              placeholderTextColor="#94A3B8"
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

        <View style={styles.field}>
          <Text style={styles.label}>Create Password</Text>
          <View style={styles.passWrap}>
            <TextInput
              value={password}
              onChangeText={(v) => {
                setPassword(v);
                setError('');
              }}
              placeholder="Min 8 chars, 1 uppercase & 1 number"
              placeholderTextColor="#94A3B8"
              secureTextEntry={!showPass}
              style={[styles.input, { flex: 1, borderWidth: 0, marginTop: 0 }]}
            />
            <TouchableOpacity onPress={() => setShowPass(!showPass)} style={{ paddingHorizontal: 8 }}>
              <Text style={{ color: '#64748B', fontSize: 12, fontWeight: '700' }}>
                {showPass ? 'Hide' : 'Show'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Confirm Password</Text>
          <TextInput
            value={confirmPassword}
            onChangeText={(v) => {
              setConfirmPassword(v);
              setError('');
            }}
            placeholder="Re-enter your password"
            placeholderTextColor="#94A3B8"
            secureTextEntry={!showPass}
            style={styles.input}
          />
        </View>

        <TouchableOpacity
          style={[styles.nextBtn, loading && { opacity: 0.7 }]}
          onPress={handleContinue}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.nextBtnText}>Send Email Verification Code →</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: 22, gap: 13, paddingBottom: 36 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  backText: { color: COLORS.muted, fontSize: 13, fontWeight: '700' },
  stepLabel: { color: '#0284C7', fontSize: 12.5, fontWeight: '800' },
  progressTrack: { height: 6, backgroundColor: COLORS.border, borderRadius: 99, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: COLORS.cyan, borderRadius: 99 },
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
  passWrap: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingRight: 8,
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
