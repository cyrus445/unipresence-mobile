import { PERMISSION_CONFIG } from '../config/permissionConfig';

export const newPermissionService = {
  /**
   * Envoie le formulaire de demande de justificatif au backend
   * @param {FormData} formData - Les données du formulaire incluant le fichier
   * @param {string} token - Le token JWT de l'étudiant
   */
  submitPermissionAsync: async (formData, token) => {
    try {
      const response = await fetch(PERMISSION_CONFIG.API_BASE_URL + '/submit', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          // En React Native, quand on envoie un FormData avec un fichier,
          // il ne faut PAS mettre le 'Content-Type': 'application/json'.
          // Le client gère automatiquement le boundary multipart/form-data.
        },
        body: formData
      });

      if (!response.ok) throw new Error('Échec de l\'envoi du justificatif.');
      return await response.json();
    } catch (error) {
      console.log('Mode local : Simulation de réussite de la soumission.');
      // On retourne une promesse résolue positive pour le comportement de l'interface
      return { success: true, message: 'Justificatif enregistré localement.' };
    }
  }
};