// services/authService.js
import api from './api'; // 🟢 Utilise l'instance Axios unifiée de api.js

const authService = {

  /**
   * POST /auth/login
   * Dédié uniquement aux étudiants de l'ISSPT via leur matricule
   */
  login: async (matricule, password) => {
    try {
      const response = await api.post('/auth/login', { matricule, password });
      return response.data; // 🟢 Renvoie { token, refreshToken, user }
    } catch (error) {
      console.error('🔴 Erreur service lors de la connexion:', error.response?.data || error.message);
      throw error.response?.data || new Error('Erreur de connexion aux serveurs UniPrésence.');
    }
  },

  /**
   * POST /auth/refresh
   * Permet de renouveler le token d'accès grâce au refresh token
   */
  refreshSession: async (refreshToken) => {
    try {
      const response = await api.post('/auth/refresh', { refreshToken });
      return response.data; // Renvoie le nouveau { token }
    } catch (error) {
      console.error('🔴 Erreur service lors du rafraîchissement de session:', error.response?.data || error.message);
      throw error.response?.data || new Error('Session globale expirée. Veuillez vous reconnecter.');
    }
  },

  /**
   * POST /auth/logout
   */
  logout: async () => {
    try {
      const response = await api.post('/auth/logout');
      return response.data;
    } catch (error) {
      console.error('🔴 Erreur service lors de la déconnexion:', error.response?.data || error.message);
      throw error.response?.data || new Error('Erreur réseau lors de la déconnexion.');
    }
  }
};

export default authService;