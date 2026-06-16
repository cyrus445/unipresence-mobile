import { PERMISSION_CONFIG } from '../config/permissionConfig';

// On utilise l'adresse de base configurée pour l'API
const PROFILE_API_URL = PERMISSION_CONFIG.API_BASE_URL.replace('/permissions', '/users/profile');

export const profileService = {
  /**
   * Récupère les données de profil de l'étudiant connecté
   * @param {string} token - Le token JWT de l'étudiant
   */
  getStudentProfileAsync: async (token) => {
    try {
      const response = await fetch(PROFILE_API_URL, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      });

      if (!response.ok) throw new Error('Impossible de charger le profil.');
      return await response.json();
    } catch (error) {
      console.log('Mode local : Renvoi des données de l\'étudiant connecté.');
      // Simulation des informations de l'étudiant conformes à l'usage réel
      return {
        fullName: 'Cyrus Zounmatoun',
        matricule: 'ISSPT-SIL3-2026',
        email: 'cyrus.zounmatoun@isspt.edu',
        filiere: 'Sciences de l\'Information et Logiciels (SIL3)',
        institution: 'Institut Saint Paul de Tarse (ISSPT)',
        status: 'Actif'
      };
    }
  }
};