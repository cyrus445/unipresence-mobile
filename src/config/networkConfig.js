export const NETWORK_CONFIG = {
  // Liste des points d'accès WiFi autorisés à l'institut (Ex: ISSPT_Student, ISSPT_Amphi)
  ALLOWED_SSIDS: ['ISSPT_WIFI_CAMPUS', 'ISSPT_AMPHI_A', 'LOCAL_DEV_WIFI'],
  
  // URL locale de ton backend Node.js pour récupérer le statut mis à jour de l'étudiant
  BACKEND_DASHBOARD_URL: 'http://10.0.2.2:5000/api/v1/student/dashboard-summary'
};