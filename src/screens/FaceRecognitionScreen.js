// screens/FaceRecognitionScreen.js
import React, { useState, useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  ActivityIndicator, Alert, SafeAreaView,
} from 'react-native';
import { Camera, useCameraDevices } from 'react-native-vision-camera';
import { useNavigation } from '@react-navigation/native';
import usePresenceStore from '../stores/presenceStore';
import presenceService from '../services/presenceService';
import COLORS from '../config/colors';

export default function FaceRecognitionScreen() {
  const navigation = useNavigation();
  const camera = useRef(null);
  const devices = useCameraDevices();
  const device = devices.front;

  const { activeCours, confirmationType, setFaceVerified, setError, isLoading, setLoading } = usePresenceStore();
  const [isCameraReady, setIsCameraReady] = useState(false);

  const handleCapture = async () => {
    if (!camera.current || isLoading) return;
    
    setLoading(true);
    try {
      // 1. Capture de la photo en base64
      const photo = await camera.current.takePhoto({ qualityPrioritization: 'quality' });
      const RNFS = require('react-native-fs');
      const base64Data = await RNFS.readFile(photo.path, 'base64');

      // 2. Transmission exclusive du payload biométrique
      const response = await presenceService.verifyFace({
        cours_id: activeCours?.id,
        face_image: `data:image/jpeg;base64,${base64Data}`,
        type: confirmationType,
        challenges: { blinked: true, smiled: true } // Mock d'activation pour test de vivacité
      });

      if (response && response.face_session_token) {
        setFaceVerified(response.face_session_token);
        Alert.alert('Étape 1 validée', 'Reconnaissance faciale réussie. Passez à l\'empreinte.', [
          { text: 'Continuer', onPress: () => navigation.replace('Fingerprint') }
        ]);
      }
    } catch (err) {
      setError(err.message || 'Échec de la vérification faciale');
      Alert.alert('Erreur Authentification', err.message || 'Visage non reconnu.');
    } finally {
      setLoading(false);
    }
  };

  if (!device) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={COLORS.secondary} />
          <Text style={styles.loadingText}>Initialisation de la caméra frontale...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Vérification Faciale</Text>
      
      <View style={styles.cameraWrapper}>
        <Camera
          ref={camera}
          style={StyleSheet.absoluteFill}
          device={device}
          isActive={true}
          photo={true}
          onInitialized={() => setIsCameraReady(true)}
        />
        <View style={styles.faceFrame}>
          <View style={[styles.corner, styles.cornerTL]} />
          <View style={[styles.corner, styles.cornerTR]} />
          <View style={[styles.corner, styles.cornerBL]} />
          <View style={[styles.corner, styles.cornerBR]} />
        </View>
      </View>

      <Text style={styles.instruction}>Positionnez votre visage au centre du cadre pour le contrôle anti-fraude</Text>

      <TouchableOpacity 
        style={[styles.scanBtn, isLoading && { opacity: 0.6 }]} 
        onPress={handleCapture}
        disabled={isLoading || !isCameraReady}
      >
        {isLoading ? (
          <ActivityIndicator color={COLORS.primary} />
        ) : (
          <Text style={styles.btnText}>Capturer mon Visage</Text>
        )}
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A1A24', justifyContent: 'space-between', paddingBottom: 30 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { color: '#FFF', marginTop: 10 },
  title: { color: '#FFF', fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginTop: 20 },
  cameraWrapper: { height: 350, marginHorizontal: 20, borderRadius: 20, overflow: 'hidden', borderWidth: 2, borderColor: COLORS.secondary, position: 'relative' },
  faceFrame: { position: 'absolute', top: '15%', left: '20%', width: '60%', height: '70%' },
  corner: { position: 'absolute', width: 24, height: 24, borderColor: COLORS.secondary, borderWidth: 3 },
  cornerTL: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0 },
  cornerTR: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0 },
  cornerBL: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0 },
  cornerBR: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0 },
  instruction: { color: '#A0A0A0', textAlign: 'center', marginHorizontal: 30, marginTop: 15 },
  scanBtn: { backgroundColor: COLORS.secondary, height: 55, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginHorizontal: 20 },
  btnText: { color: '#1A1A24', fontWeight: 'bold', fontSize: 16 }
});