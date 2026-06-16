// src/stores/scheduleStore.js
import { create } from 'zustand';
import scheduleService from '../services/scheduleService';

const useScheduleStore = create((set, get) => ({
  schedule: [],
  isLoading: false,
  error: null,
  lastFetched: null,

  /**
   * Récupère l'emploi du temps hebdomadaire depuis le serveur
   */
  fetchSchedule: async (token) => {
    if (!token) {
      set({ error: "Authentification requise pour charger l'emploi du temps." });
      return;
    }
    
    set({ isLoading: true, error: null });
    try {
      const data = await scheduleService.getWeeklySchedule(token);
      set({ 
        schedule: data.courses || [], 
        isLoading: false, 
        lastFetched: Date.now() 
      });
    } catch (err) {
      set({ isLoading: false, error: err.message || "Erreur réseau lors du chargement." });
    }
  },

  /**
   * Met à jour localement le statut de présence d'un cours spécifique
   * Évite de recharger toute l'API après un émargement réussi
   */
  updateCourseStatut: (coursId, statut) => {
    set((state) => ({
      schedule: state.schedule.map((c) =>
        c.id === coursId ? { ...c, presence_statut: statut } : c
      ),
    }));
  },

  /**
   * Nettoie le store lors de la déconnexion
   */
  clearSchedule: () => set({ schedule: [], error: null, lastFetched: null }),
}));

export default useScheduleStore;