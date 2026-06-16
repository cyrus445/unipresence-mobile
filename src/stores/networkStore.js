import { create } from 'zustand';
import { wifiService } from '../services/wifiService';

export const useNetworkStore = create((set) => ({
  isWifiValid: false,
  currentSsid: null,
  isChecking: false,

  verifyNetwork: async () => {
    set({ isChecking: true });
    const result = await wifiService.checkCampusWifiAsync();
    
    set({
      isWifiValid: result.isConnected,
      currentSsid: result.ssid || null,
      isChecking: false
    });
    return result.isConnected;
  }
}));