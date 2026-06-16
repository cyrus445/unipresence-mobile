// stores/authStore.js
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import authService from '../services/authService';

const useAuthStore = create(
  persist(
    (set, get) => ({
      token: null,
      student: null, 
      isLoading: false,
      error: null,

      login: async (matricule, password) => {
        set({ isLoading: true, error: null });
        try {
          const data = await authService.login(matricule, password);
          set({ 
            token: data.token, 
            student: data.student || data.user, 
            isLoading: false 
          });
          return true;
        } catch (err) {
          set({ isLoading: false, error: err.message });
          return false;
        }
      },

      logout: async () => {
        try {
          await authService.logout();
        } catch (_) {}
        set({ token: null, student: null, error: null });
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'unipresence-auth',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useAuthStore;