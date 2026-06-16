// config/apiConfig.js

const API_CONFIG = {
  // 💡 Émulateur Android Studio : utiliser 'http://10.0.2.2:5000/api/v1'
  // 💡 Téléphone Physique (Expo Go via Wi-Fi) : utiliser l'IP de ton PC
  BASE_URL: 'http://192.168.177.81:5000/api/v1',
  TIMEOUT: 15000,
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
};

export default API_CONFIG;