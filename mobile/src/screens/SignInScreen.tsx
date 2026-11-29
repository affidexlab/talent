import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';
import { useTalent } from '../context/TalentContext';

export const SignInScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { signInWithPassword } = useTalent();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError('');
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password || password.length < 6) {
      setError('Please enter your password (minimum 6 characters).');
      return;
    }

    setLoading(true);
    const res = await signInWithPassword(trimmedEmail, password);
    setLoading(false);

    if (!res.ok) {
      setError(res.error || 'Invalid email or password. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1, justifyContent: 'space-between' }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}>
          <View>
            <View style={styles.header}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Text style={styles.backText}>← Back</Text>
              </TouchableOpacity>
              <View style={styles.brandRow}>
                <Image source={require('../../assets/icon.png')} style={styles.logo} />
                <View>
                  <Text style={styles.kicker}>SECURE SIGN IN</Text>
                  <Text style={styles.heading}>Sign In to Affidex</Text>
                </View>
              </View>
            </View>

            <View style={styles.form}>
              {Boolean(error) && (
                <View style={styles.errorBox}>
                  <Text style={styles.errorText}>⚠️ {error}</Text>
                </View>
              )}

              <View>
                <Text style={styles.label}>Email Address</Text>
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

              <View>
                <View style={styles.labelRow}>
                  <Text style={styles.label}>Password</Text>
                  <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
                    <Text style={styles.forgotLink}>Forgot Password?</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.passWrap}>
                  <TextInput
                    value={password}
                    onChangeText={(v) => {
                      setPassword(v);
                      setError('');
                    }}
                    placeholder="Enter your password"
                    placeholderTextColor="#94A3B8"
                    secureTextEntry={!showPass}
                    style={[styles.input, { flex: 1, borderWidth: 0, marginTop: 0 }]}
                  />
                  <TouchableOpacity onPress={() => setShowPass(!showPass)} style={styles.showBtn}>
                    <Text style={styles.showBtnText}>{showPass ? 'Hide' : 'Show'}</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <TouchableOpacity
                style={[styles.submitBtn, loading && { opacity: 0.7 }]}
                onPress={handleLogin}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.submitBtnText}>Sign In to Talent Bank →</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>New to Affidex Global? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('RegisterContact')}>
              <Text style={styles.footerLink}>Create Talent Profile</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    backgroundColor: COLORS.navy,
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 28,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    gap: 16,
  },
  backText: { color: '#7DD3FC', fontSize: 13, fontWeight: '700' },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  logo: { width: 48, height: 48, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(56,189,248,0.4)' },
  kicker: { color: '#7DD3FC', fontSize: 10.5, fontWeight: '800', letterSpacing: 1.2 },
  heading: { color: '#FFFFFF', fontSize: 22, fontWeight: '800' },
  form: { padding: 22, gap: 16 },
  errorBox: {
    backgroundColor: '#FFF1F2',
    borderWidth: 1,
    borderColor: '#FECDD3',
    borderRadius: 12,
    padding: 12,
  },
  errorText: { color: '#BE123C', fontSize: 12.5, fontWeight: '700' },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { fontSize: 12, fontWeight: '700', color: '#475569' },
  forgotLink: { fontSize: 12, fontWeight: '700', color: '#0284C7' },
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
  passWrap: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingRight: 12,
  },
  showBtn: { paddingHorizontal: 8, paddingVertical: 6 },
  showBtnText: { color: '#64748B', fontSize: 12, fontWeight: '700' },
  submitBtn: {
    marginTop: 8,
    backgroundColor: COLORS.navy,
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
  },
  submitBtnText: { color: '#FFFFFF', fontSize: 14.5, fontWeight: '800' },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 18,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  footerText: { color: COLORS.muted, fontSize: 13 },
  footerLink: { color: '#0284C7', fontSize: 13, fontWeight: '800' },
});
