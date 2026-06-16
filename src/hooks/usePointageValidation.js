import { useState } from 'react';
import { biometricService } from '../services/biometricService';
import { attendanceService } from '../services/attendanceService';
import { useAuthStore } from '../stores/authStore';

export function usePointageValidation() {
  const { token } = useAuthStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const validateAndSubmit = async (sessionId) => {
    setIsSubmitting(true);
    setStatusMessage('Vérification de l\'empreinte...');

    try {
      // 1. Déclenchement du capteur d'empreinte natif du téléphone
      const bioResult = await biometricService.authenticateAsync();

      if (!bioResult.success) {
        setStatusMessage('Empreinte non reconnue ou annulée.');
        setIsSubmitting(false);
        return { success: false, reason: 'BIOMETRIC_FAILED' };
      }

      // 2. L'empreinte est valide localement, on signe et envoie au backend local
      setStatusMessage('Envoi de la signature au serveur...');
      const mockBioToken = `sig-authenticated-${Date.now()}`;
      
      await attendanceService.submitAttendanceAsync(sessionId, mockBioToken, token);

      setStatusMessage('Présence validée avec succès !');
      setIsSubmitting(false);
      return { success: true };

    } catch (error) {
      setStatusMessage(error.message || 'Erreur de connexion au serveur local.');
      setIsSubmitting(false);
      return { success: false, reason: 'SERVER_ERROR', message: error.message };
    }
  };

  return {
    validateAndSubmit,
    isSubmitting,
    statusMessage
  };
}