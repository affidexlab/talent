import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';
import { useTalent } from '../context/TalentContext';

export const VerifyEmailScreen: React.FC<{ navigation: any; route: any }> = ({
  navigation,
  route,
}) => {
  const { profile, verifySignupOtp, resendSignupOtp } = useTalent();
  const targetEmail = route?.params?.email || profile.email;

  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(60);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const handleVerify = async () => {
    setError('');
    setInfo('');
    if (otp.trim().length < 6) {
      setError('Please enter the 6-digit verification code sent to your email.');
      return;
    }
    setLoading(true);
    const res = await verifySignupOtp(targetEmail, otp.trim());
    setLoading(false);

    if (!res.ok) {
      setError(res.error || 'Invalid or expired code. Please try again.');
      return;
    }
    navigation.navigate('RegisterRoles');
  };

  const handleResend = async () => {
    if (cooldown > 0) return;
    setError('');
    const res = await resendSignupOtp(targetEmail);
    if (!res.ok) {
      setError(res.error || 'Could not resend code.');
    } else {
      setInfo('A new 6-digit verification code has been sent to your email.');
      setCooldown(60);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <View style={styles.topRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.stepLabel}>Step 2 of 4</Text>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: '50%' }]} />
        </View>

        <View style={styles.iconCircle}>
          <Text style={{ fontSize: 28 }}>✉️</Text>
        </View>

        <Text style={styles.heading}>Verify Your Email</Text>
        <Text style={styles.sub}>
          We sent a 6-digit OTP verification code to{' '}
          <Text style={{ fontWeight: '800', color: COLORS.navy }}>{targetEmail}</Text>. Enter it
          below to secure your account.
        </Text>

        {Boolean(error) && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>⚠️ {error}</Text>
          </View>
        )}

        {Boolean(info) && (
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>✓ {info}</Text>
          </View>
        )}

        <TextInput
          value={otp}
          onChangeText={(v) => {
            setOtp(v.replace(/[^0-9]/g, '').slice(0, 6));
            setError('');
          }}
          placeholder="000000"
          placeholderTextColor="#94A3B8"
          keyboardType="number-pad"
          maxLength={6}
          style={styles.otpInput}
        />

        <TouchableOpacity
          style={[styles.verifyBtn, loading && { opacity: 0.7 }]}
          onPress={handleVerify}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.verifyBtnText}>Verify Email &amp; Continue →</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleResend}
          disabled={cooldown > 0}
          style={{ alignItems: 'center', marginTop: 8 }}
        >
          <Text style={[styles.resendText, cooldown > 0 && { color: '#94A3B8' }]}>
            {cooldown > 0 ? `Resend code in ${cooldown}s` : 'Didn’t receive a code? Resend OTP'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  inner: { padding: 22, gap: 14 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  backText: { color: COLORS.muted, fontSize: 13, fontWeight: '700' },
  stepLabel: { color: '#0284C7', fontSize: 12.5, fontWeight: '800' },
  progressTrack: { height: 6, backgroundColor: COLORS.border, borderRadius: 99, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: COLORS.cyan, borderRadius: 99 },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: '#E0F2FE',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  heading: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  sub: { fontSize: 13.5, color: COLORS.muted, lineHeight: 20 },
  errorBox: {
    backgroundColor: '#FFF1F2',
    borderWidth: 1,
    borderColor: '#FECDD3',
    borderRadius: 12,
    padding: 12,
  },
  errorText: { color: '#BE123C', fontSize: 12.5, fontWeight: '700' },
  infoBox: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    borderRadius: 12,
    padding: 12,
  },
  infoText: { color: '#047857', fontSize: 12.5, fontWeight: '700' },
  otpInput: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.cyan,
    borderRadius: 16,
    paddingVertical: 16,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: 12,
    textAlign: 'center',
    color: COLORS.navy,
    marginTop: 6,
  },
  verifyBtn: {
    backgroundColor: COLORS.navy,
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 4,
  },
  verifyBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  resendText: { color: '#0284C7', fontSize: 13, fontWeight: '700' },
});
