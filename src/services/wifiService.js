import { WIFI_API_URL } from '../config/wifiConfig';

export const wifiService = {
  /**
   * Récupère la liste des réseaux Wi-Fi universitaires autorisés pour le pointage
   * @param {string} token - Le token JWT de l'étudiant
   */
  getAllowedNetworksAsync: async (token) => {
    try {
      const response = await fetch(WIFI_API_URL, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      });

      if (!response.ok) throw new Error('Erreur de récupération des réseaux.');
      return await response.json();
    } catch (error) {
      console.log('Mode local : Chargement du réseau attendu conforme à l\'Écran 13.');
      // Retourne exactement les données visibles dans la card rouge de ton fichier HTML
      return {
        expectedSSID: 'ISSPT-Etudiants',
        signalRequired: 'Excellent / Fort'
      };
    }
  },

  /**
   * Récupère les données du tableau de bord pour l'écran d'accueil
   * @param {string} token - Le token JWT de l'étudiant
   */
  fetchDashboardData: async (token) => {
    try {
      const response = await fetch('http://10.0.2.2:5000/api/v1/dashboard', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      });

      if (!response.ok) throw new Error('Impossible de charger le dashboard.');
      return await response.json();
    } catch (error) {
      console.log('Mode local : Données du tableau de bord en mode simulé.');
      // Simulation de données conformes au design du HomeDashboardScreen
      return {
        currentClass: {
          name: 'Architecture des Systèmes d\'Information',
          professor: 'Dr. Geovanie Zotchi',
          time: '08:00',
          room: 'L1'
        },
        todayStats: {
          attendances: 2,
          totalSessions: 3
        },
        pendingPermissions: 0
      };
    }
  },

  /**
   * Vérifie la connexion au réseau WiFi campus (si implémenté localement)
   */
  checkCampusWifiAsync: async () => {
    try {
      // Si tu as une logique locale pour vérifier le WiFi
      return {
        isConnected: true,
        ssid: 'ISSPT-Etudiants'
      };
    } catch (error) {
      console.log('Vérification WiFi: Mode simulé');
      return {
        isConnected: true,
        ssid: 'ISSPT-Etudiants'
      };
    }
  }
};