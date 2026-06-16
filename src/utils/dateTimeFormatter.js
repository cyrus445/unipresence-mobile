export const dateTimeFormatter = {
  /**
   * Retourne l'heure actuelle au format HH:MM (ex: 08:34)
   */
  getCurrentTimeStr: () => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  },

  /**
   * Retourne la date actuelle au format lisible en français
   */
  getCurrentDateLongStr: () => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString('fr-FR', options);
  }
};