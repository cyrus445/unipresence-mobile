
// screens/LoginScreen.js
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  Image, ActivityIndicator, KeyboardAvoidingView,
  Platform, ScrollView, Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import useAuthStore from '../stores/authStore';
import COLORS from '../config/colors';

export default function LoginScreen() {
  const navigation = useNavigation();
  const { login, isLoading, error, clearError } = useAuthStore();
  const [matricule, setMatricule] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Connexion UniPrésence</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary },
  scroll: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 40 },
  logoWrapper: { alignItems: 'center', marginBottom: 32 },
  logo: { width: 100, height: 100, marginBottom: 12 },
  institutName: { color: COLORS.white, fontSize: 16, fontWeight: '800', letterSpacing: 1 },
  institutSub: { color: COLORS.secondary, fontSize: 14, fontWeight: '700', letterSpacing: 1 },
  divider: { width: 60, height: 2, backgroundColor: COLORS.secondary, marginVertical: 14, borderRadius: 2 },
  appName: { color: COLORS.secondary, fontSize: 28, fontWeight: '900', letterSpacing: 2 },
  appSub: { color: COLORS.gray, fontSize: 13, marginTop: 4 },
  card: { backgroundColor: COLORS.cardBg, borderRadius: 20, padding: 28, borderWidth: 1, borderColor: COLORS.borderColor, elevation: 10, shadowColor: '#000', shadowOpacity: 0.4, shadowOffset: { width: 0, height: 8 }, shadowRadius: 20 },
  cardTitle: { color: COLORS.white, fontSize: 20, fontWeight: '700', marginBottom: 20, textAlign: 'center' },
  errorBox: { backgroundColor: 'rgba(231,76,60,0.15)', borderWidth: 1, borderColor: COLORS.danger, borderRadius: 10, padding: 12, marginBottom: 16 },
  errorText: { color: COLORS.danger, fontSize: 13, textAlign: 'center' },
  label: { color: COLORS.gray, fontSize: 12, fontWeight: '600', marginBottom: 6, marginTop: 14, letterSpacing: 0.5 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primary, borderRadius: 12, borderWidth: 1, borderColor: COLORS.borderColor, paddingHorizontal: 14, height: 52 },
  inputIcon: { fontSize: 16, marginRight: 10 },
  input: { flex: 1, color: COLORS.white, fontSize: 15 },
  eyeBtn: { padding: 6 },
  eyeIcon: { fontSize: 16 },
  loginBtn: { backgroundColor: COLORS.secondary, borderRadius: 14, height: 54, alignItems: 'center', justifyContent: 'center', marginTop: 28, elevation: 8, shadowColor: COLORS.secondary, shadowOpacity: 0.5, shadowOffset: { width: 0, height: 6 }, shadowRadius: 12 },
  loginBtnDisabled: { opacity: 0.6 },
  loginBtnText: { color: COLORS.primary, fontSize: 16, fontWeight: '900', letterSpacing: 1.5 },
  footer: { color: COLORS.darkGray, fontSize: 11, textAlign: 'center', marginTop: 28 },
});