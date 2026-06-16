import { PERMISSION_CONFIG } from '../config/permissionConfig';

// Extraction de l'URL de base pour cibler les sessions d'émargement
const QR_API_URL = PERMISSION_CONFIG.API_BASE_URL.replace('/permissions', '/sessions');

export const qrCodeService = {
  /**
   * Récupère un nouveau jeton QR dynamique généré par le backend pour le cours actif
   * @param {string} courseId - L'identifiant du cours lancé
   * @param {string} token - Le token JWT du responsable de classe
   */
  generateLiveQrTokenAsync: async (courseId, token) => {
    try {
      const response = await fetch(`${QR_API_URL}/generate-qr`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ courseId })
      });

      if (!response.ok) throw new Error('Impossible de générer le code QR.');
      return await response.json();
    } catch (error) {
      console.log('Mode local : Génération d\'un code rotatif UniPresence fictif.');
      // Renvoie un hash fictif unique et changeant basé sur le timestamp
      return {
        qrCodeValue: `unipresence-token-live-${Math.random().toString(36).substring(2, 11)}`,
        expiresInSeconds: 15
      };
    }
  }
};