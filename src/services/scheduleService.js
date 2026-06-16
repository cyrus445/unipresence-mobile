// src/services/scheduleService.js
import api from './api'; // 🟢 Utilisation de l'instance Axios unifiée

const scheduleService = {

  /**
   * GET /courses/weekly
   * Récupère l'emploi du temps de la semaine pour l'étudiant connecté.
   * Le token est passé par l'intercepteur ou configuré dynamiquement.
   */
  getWeeklySchedule: async (token) => {
    try {
      // Configuration des headers avec le token fourni par le store
      const config = token 
        ? { headers: { 'Authorization': `Bearer ${token}` } } 
        : {};

      // L'instance 'api' possède déjà le préfixe '/api/v1' via api.js
      const response = await api.get('/courses/weekly', config);
      
      return response.data; // 🟢 Renvoie directement { courses: [...] }
    } catch (error) {
      console.error('🔴 Erreur service lors de la récupération de l\'emploi du temps:', error.response?.data || error.message);
      throw error.response?.data || new Error('Impossible de récupérer votre emploi du temps hebdomadaire.');
    }
  },
};

export default scheduleService;