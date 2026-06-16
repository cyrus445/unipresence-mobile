export const historyService = {
  /**
   * Récupère l'historique des émargements depuis le serveur local Node.js
   * @param {string} token - Token JWT d'authentification
   */
  fetchStudentHistoryAsync: async (token) => {
    try {
      const response = await fetch('http://10.0.2.2:5000/api/v1/presences/historique', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Impossible de récupérer l\'historique.');
      }
      return await response.json();
    } catch (error) {
      console.log('Mode local : Utilisation des données fictives d\'historique.');
      
      // Données mockées réalistes conformes au design de l'application
      return [
        {
          id: 'h1',
          courseName: 'Architecture des Systèmes d\'Information',
          professor: 'Dr. Geovanie Zotchi',
          date: '2026-05-26',
          time: '08:12',
          status: 'PRESENT', // Vert
        },
        {
          id: 'h2',
          courseName: 'Base de Données Avancées (PostgreSQL)',
          professor: 'Dr. Ella Hounkpatin',
          date: '2026-05-25',
          time: '14:45',
          status: 'LATE', // Orange / Jaune
        },
        {
          id: 'h3',
          courseName: 'Algorithmique et Intelligence Artificielle',
          professor: 'Dr. Geovanie Zotchi',
          date: '2026-05-20',
          time: '--:--',
          status: 'ABSENCE_JUSTIFIED', // Bleu gray
        },
        {
          id: 'h4',
          courseName: 'Développement Mobile React Native',
          professor: 'Ing. Cyrus Zounmatoun',
          date: '2026-05-18',
          time: '--:--',
          status: 'ABSENCE_UNJUSTIFIED', // Rouge
        }
      ];
    }
  }
};