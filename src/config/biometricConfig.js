export const BIOMETRIC_CONFIG = {
  // Titre et messages de l'invite système native Android / iOS
  PROMPT_TITLE: 'Authentification UniPresence',
  PROMPT_SUBTITLE: 'Enregistrement de l\'empreinte digitale',
  PROMPT_CANCEL: 'Annuler',
  
  // URL locale pour l'envoi de la clé publique de l'empreinte au serveur Node.js local
  BACKEND_BIO_URL: 'http://192.168.177.81:5000/api/v1/auth/register-biometrics' // '10.0.2.2' correspond à localhost pour l'émulateur Android
};