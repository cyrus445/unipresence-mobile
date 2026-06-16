// stores/presenceStore.js
import { create } from 'zustand';

const usePresenceStore = create((set) => ({
  activeCours: null,          // Cours en cours d'émargement
  confirmationType: null,     // 'arrival' | 'departure'
  faceVerified: false,
  faceSessionToken: null,     // Jeton sécurisé temporaire généré par le backend
  fingerprintVerified: false,
  presenceId: null,           // ID de la présence finale enregistrée
  isLoading: false,           // Remplacement global de 'scanning'
  error: null,

  setActiveCours: (cours, type) =>
    set({ 
      activeCours: cours, 
      confirmationType: type, 
      faceVerified: false,
      faceSessionToken: null, 
      fingerprintVerified: false, 
      presenceId: null, 
      error: null 
    }),

  setFaceVerified: (faceSessionToken) =>
    set({ faceVerified: true, faceSessionToken, error: null }),

  setFingerprintVerified: (presenceId) =>
    set({ fingerprintVerified: true, presenceId, error: null }),

  setLoading: (v) => set({ isLoading: v }),
  setError: (msg) => set({ error: msg }),

  reset: () =>
    set({ 
      activeCours: null, 
      confirmationType: null, 
      faceVerified: false,
      faceSessionToken: null, 
      fingerprintVerified: false, 
      presenceId: null,
      isLoading: false, 
      error: null 
    }),
}));

export default usePresenceStore;