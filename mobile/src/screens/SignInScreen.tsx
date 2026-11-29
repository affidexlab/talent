import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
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
  const { signIn } = useTalent();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleLogin = async () => {
    await signIn(identifier || 'chinedu.okafor@example.com');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1, justifyContent: 'space-between' }}
      >
        <View>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.backText}>← Back</Text>
            </TouchableOpacity>
            <View style={styles.brandRow}>
              <Image source={require('../../assets/icon.png')} style={styles.logo} />
              <View>
                <Text style={styles.kicker}>WELCOME BACK</Text>
                <Text style={styles.heading}>Sign In to Affidex</Text>
              </View>
            </View>
          </View>

          <View style={styles.form}>
            <View>
              <Text style={styles.label}>Email or Phone Number</Text>
              <TextInput
                value={identifier}
                onChangeText={setIdentifier}
                placeholder="you@example.com or +234 803..."
                placeholderTextColor="#94A3B8"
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
                  onChangeText={setPassword}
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

            <TouchableOpacity style={styles.submitBtn} onPress={handleLogin}>
              <Text style={styles.submitBtnText}>Sign In to Talent Bank →</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>New to Affidex Global? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('RegisterContact')}>
            <Text style={styles.footerLink}>Create Talent Profile</Text>
          </TouchableOpacity>
        </View>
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
