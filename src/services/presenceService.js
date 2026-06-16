// services/presenceService.js
import api from './api';

/**
 * SERVICE PRESENCE - Émargement Biométrique (Visage & Empreinte)
 * Dédié exclusivement aux Étudiants - UniPrésence ISSPT
 */
const presenceService = {
  
  /**
   * ÉTAPE 1 : Validation faciale ou Enrôlement initial du visage
   * POST /presences/face-verify
   */
  verifyFace: async (data) => {
    try {
      const response = await api.post('/presences/face-verify', {
        cours_id: data.cours_id,
        face_image: data.face_image,
        type: data.type,
        challenges: data.challenges // Test de vivacité (clignement, sourire)
      });
      return response.data;
    } catch (error) {
      console.error('🔴 Erreur service lors de la vérification faciale:', error.response?.data || error.message);
      throw error.response?.data || new Error('Impossible de joindre le serveur biométrique facial.');
    }
  },

  /**
   * ÉTAPE 2 : Validation finale par empreinte digitale
   * POST /presences/fingerprint-verify
   */
  verifyFingerprint: async (data) => {
    try {
      const response = await api.post('/presences/fingerprint-verify', {
        cours_id: data.cours_id,
        signature: data.signature,
        type: data.type,
        face_session_token: data.face_session_token // Token de sécurisation issu de l'étape 1
      });
      return response.data;
    } catch (error) {
      console.error('🔴 Erreur service lors de la vérification de l\'empreinte:', error.response?.data || error.message);
      throw error.response?.data || new Error('Session expirée ou tentative de fraude biométrique détectée.');
    }
  }
};

export default presenceService;