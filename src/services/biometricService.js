import * as LocalAuthentication from 'expo-local-authentication';
import { BIOMETRIC_CONFIG } from '../config/biometricConfig';

export const biometricService = {
  /**
   * Vérifie si l'appareil possède le matériel nécessaire et si des empreintes sont configurées
   */
  checkHardwareAsync: async () => {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    return hasHardware && isEnrolled;
  },

  /**
   * Déclenche le capteur d'empreinte digitale pour l'enregistrement
   */
  authenticateAsync: async () => {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: BIOMETRIC_CONFIG.PROMPT_SUBTITLE,
      cancelLabel: BIOMETRIC_CONFIG.PROMPT_CANCEL,
      disableDeviceFallback: true, // Force l'utilisation stricte de la biométrie (pas de code PIN de secours)
    });
    return result;
  },

  /**
   * Envoie la confirmation de l'enregistrement au backend Node.js local
   */
  saveBioKeyToBackend: async (userEmail, token) => {
    try {
      const response = await fetch(BIOMETRIC_CONFIG.BACKEND_BIO_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          email: userEmail,
          biometricKey: `mock-pub-key-${Date.now()}`, // Simulation d'une clé d'authentification liée à l'empreinte
          deviceModel: 'Mobile Device Local'
        })
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la sauvegarde sur le serveur local.');
      }
      return await response.json();
    } catch (error) {
      console.error('Erreur Service Bio:', error);
      throw error;
    }
  }
};