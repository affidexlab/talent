import React, { useState } from 'react';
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

export const ForgotPasswordScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { sendPasswordReset, verifyRecoveryAndReset } = useTalent();
  const [email, setEmail] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    setError('');
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter your registered email address.');
      return;
    }
    setLoading(true);
    const res = await sendPasswordReset(email);
    setLoading(false);
    if (!res.ok) {
      setError(res.error || 'Could not send reset code.');
      return;
    }
    setCodeSent(true);
  };

  const handleReset = async () => {
    setError('');
    if (otp.trim().length < 6) {
      setError('Please enter the 6-digit verification code from your email.');
      return;
    }
    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters.');
      return;
    }
    setLoading(true);
    const res = await verifyRecoveryAndReset(email, otp, newPassword);
    setLoading(false);
    if (!res.ok) {
      setError(res.error || 'Invalid code or reset failed.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back to Sign In</Text>
        </TouchableOpacity>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>ACCOUNT RECOVERY</Text>
        </View>
        <Text style={styles.heading}>Reset Your Password</Text>
        <Text style={styles.sub}>
          Enter your registered email address and we’ll send a 6-digit recovery code.
        </Text>

        {Boolean(error) && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>⚠️ {error}</Text>
          </View>
        )}

        <View style={styles.field}>
          <Text style={styles.label}>Registered Email Address</Text>
          <TextInput
            value={email}
            onChangeText={(v) => {
              setEmail(v);
              setError('');
            }}
            placeholder="you@example.com"
            placeholderTextColor="#94A3B8"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        {!codeSent ? (
          <TouchableOpacity
            style={[styles.navyBtn, loading && { opacity: 0.7 }]}
            onPress={handleSend}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.btnText}>Send 6-Digit Verification Code</Text>
            )}
          </TouchableOpacity>
        ) : (
          <View style={styles.resetBox}>
            <View style={styles.sentBanner}>
              <Text style={styles.sentText}>
                ✓ Verification code sent! Check your inbox or spam folder.
              </Text>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Verification Code (OTP)</Text>
              <TextInput
                value={otp}
                onChangeText={(v) => {
                  setOtp(v.replace(/[^0-9]/g, '').slice(0, 8));
                  setError('');
                }}
                placeholder="Enter code"
                placeholderTextColor="#94A3B8"
                keyboardType="number-pad"
                maxLength={8}
                style={[styles.input, { letterSpacing: 6, fontWeight: '800', textAlign: 'center' }]}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>New Password (min 8 chars)</Text>
              <TextInput
                value={newPassword}
                onChangeText={(v) => {
                  setNewPassword(v);
                  setError('');
                }}
                placeholder="Create a strong password"
                placeholderTextColor="#94A3B8"
                secureTextEntry
                style={styles.input}
              />
            </View>

            <TouchableOpacity
              style={[styles.emeraldBtn, loading && { opacity: 0.7 }]}
              onPress={handleReset}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.btnText}>Reset Password &amp; Sign In ✓</Text>
              )}
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  inner: { padding: 22, gap: 12 },
  backText: { color: COLORS.muted, fontSize: 13, fontWeight: '700', marginBottom: 6 },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
  },
  badgeText: { color: '#0369A1', fontSize: 10.5, fontWeight: '800' },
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
  field: { marginTop: 4 },
  label: { fontSize: 12, fontWeight: '700', color: '#475569' },
  input: {
    marginTop: 6,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 14,
    color: COLORS.text,
  },
  navyBtn: {
    marginTop: 8,
    backgroundColor: COLORS.navy,
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
  },
  emeraldBtn: {
    marginTop: 8,
    backgroundColor: COLORS.emerald,
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
  },
  btnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  resetBox: { gap: 12, marginTop: 4 },
  sentBanner: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    padding: 12,
    borderRadius: 12,
  },
  sentText: { color: '#047857', fontSize: 12, fontWeight: '700' },
});
