// screens/FingerprintScreen.js
import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  ActivityIndicator, Alert, SafeAreaView, Animated, Easing,
} from 'react-native';
import ReactNativeBiometrics from 'react-native-biometrics';
import { useNavigation } from '@react-navigation/native';
import usePresenceStore from '../stores/presenceStore';
import useScheduleStore from '../stores/scheduleStore';
import presenceService from '../services/presenceService';
import COLORS from '../config/colors';

const rnBiometrics = new ReactNativeBiometrics();

export default function FingerprintScreen() {
  const navigation = useNavigation();
  const {
    activeCours, confirmationType, faceSessionToken,
    setFingerprintVerified, setLoading, setError, isLoading, reset,
  } = usePresenceStore();
  const { updateCourseStatut } = useScheduleStore();

  const pulseAnim = React.useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.15, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true })
      ])
    ).start();
  }, [pulseAnim]);

  const handleFingerprintScan = async () => {
    if (isLoading) return;
    setLoading(true);

    try {
      // 1. Déclenchement du capteur d'empreinte dactyloscopique local
      const biometricsResult = await rnBiometrics.simplePrompt({ promptMessage: 'Scannez votre empreinte digitale' });
      
      if (biometricsResult.success) {
        const response = await presenceService.verifyFingerprint({
          cours_id: activeCours?.id,
          signature: biometricsResult.signature || 'HARDWARE_VERIFIED_KEY',
          type: confirmationType,
          face_session_token: faceSessionToken
        });

        if (response && response.verified) {
          setFingerprintVerified(response.presence_id);
          
          updateCourseStatut(activeCours.id, confirmationType === 'arrival' ? 'Présent' : 'Départ Validé');

          Alert.alert('Émargement Réussi', 'Votre présence a été enregistrée à l\'ISSPT.', [
            { text: 'OK', onPress: () => {
                reset();
                navigation.navigate('Schedule');
              } 
            }
          ]);
        }
      } else {
        Alert.alert('Annulé', 'Le scan de l\'empreinte digitale a été abandonné.');
      }
    } catch (err) {
      setError(err.message || 'Erreur dactyloscopique');
      Alert.alert('Erreur Empreinte', err.message || 'Flux biométrique interrompu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Validation Empreinte</Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>COURS SÉLECTIONNÉ :</Text>
        <Text style={styles.infoCours}>{activeCours?.title || 'Matière Non Spécifiée'}</Text>
      </View>

      <View style={styles.fingerprintArea}>
        <Animated.View style={[styles.fingerprintCircle, { transform: [{ scale: pulseAnim }] }]}>
          <Text style={styles.fingerprintIcon}>☝️</Text>
        </Animated.View>
      </View>

      <Text style={styles.instruction}>Veuillez poser votre doigt sur le lecteur d'empreinte digitale intégré pour valider définitivement votre émargement.</Text>

      <TouchableOpacity 
        style={[styles.scanBtn, isLoading && { backgroundColor: COLORS.gray }]} 
        onPress={handleFingerprintScan}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color={COLORS.primary} />
        ) : (
          <Text style={styles.btnText}>Scanner mon Empreinte</Text>
        )}
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A1A24', justifyContent: 'space-between', paddingBottom: 30 },
  title: { color: '#FFF', fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginTop: 20 },
  infoBox: { backgroundColor: '#252538', padding: 15, borderRadius: 12, marginHorizontal: 20 },
  infoTitle: { color: COLORS.secondary, fontSize: 12, fontWeight: 'bold' },
  infoCours: { color: '#FFF', fontSize: 16, marginTop: 5 },
  fingerprintArea: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  fingerprintCircle: { width: 130, height: 130, borderRadius: 65, backgroundColor: 'rgba(241,196,15,0.1)', borderWidth: 2, borderColor: COLORS.secondary, justifyContent: 'center', alignItems: 'center' },
  fingerprintIcon: { fontSize: 50 },
  instruction: { color: '#A0A0A0', textAlign: 'center', marginHorizontal: 30, marginBottom: 30 },
  scanBtn: { backgroundColor: COLORS.secondary, height: 55, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginHorizontal: 20 },
  btnText: { color: '#1A1A24', fontWeight: 'bold', fontSize: 16 }
});