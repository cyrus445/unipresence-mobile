import React from 'react';
import { render, fireEvent, screen, act } from '@testing-library/react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
// Correction de l'import : on est dans src/__tests__, donc ../navigation pointe vers src/navigation
import AppNavigator from '../navigation/AppNavigator';

// ==========================================
// 1. MOCK DES MODULES NATIFS
// ==========================================
jest.mock('react-native-vision-camera', () => ({
  Camera: () => null,
  useCameraDevices: () => ({ front: {} }),
}));

jest.mock('react-native-biometrics', () => {
  return jest.fn().mockImplementation(() => ({
    createKeys: jest.fn().mockResolvedValue({ publicKey: 'mock_pub_key' }),
    createSignature: jest.fn().mockResolvedValue({ success: true, signature: 'mock_fingerprint_signature' }),
  }));
});

jest.mock('expo-location', () => ({
  requestForegroundPermissionsAsync: jest.fn().mockResolvedValue({ status: 'granted' }),
  getCurrentPositionAsync: jest.fn().mockResolvedValue({ coords: { latitude: 6.3654, longitude: 2.4356 } }),
}));

// ==========================================
// 2. MOCK DES SERVICES (Correction des chemins)
// ==========================================
// Comme le test est dans src/__tests__, ../services/authService est le bon chemin
jest.mock('../services/authService', () => ({
  login: jest.fn().mockResolvedValue({
    token: 'fake-jwt-token',
    student: { id: 101, nom: 'ZOUNMATOUN', prenom: 'Cyrus', filiere: 'SYSTEME INFORMATIQUE ET LOGICIEL', annee: 'Licence 3' }
  }),
  logout: jest.fn().mockResolvedValue({ message: 'Déconnexion effectuée.' })
}));

jest.mock('../services/presenceService', () => ({
  verifyFace: jest.fn().mockResolvedValue({ verified: true, face_session_token: 'valid-face-token-123' }),
  verifyFingerprint: jest.fn().mockResolvedValue({ verified: true, message: 'Arrivée enregistrée avec succès.' }),
}));

jest.mock('../services/scheduleService', () => ({
  getWeeklySchedule: jest.fn().mockResolvedValue({
    courses: [
      { id: 1, intitule: 'Architecture des Logiciels', enseignant: 'Dr. Mensah', salle: 'Salle L3', presence_statut: 'non_emarge' }
    ]
  }),
}));

// ==========================================
// 3. SCÉNARIO DE TEST
// ==========================================
describe('⚙️ SIMULATION TEXTUELLE COMPLÈTE - APPLICATION UNIPRÉSENCE', () => {
  
  it('Déroule le flux utilisateur complet de bout en bout', async () => {
    
    render(
      <GestureHandlerRootView style={{ flex: 1 }}>
        <AppNavigator />
      </GestureHandlerRootView>
    );
    
    // Attendre que l'écran de Login soit prêt
    const inputMatricule = await screen.findByPlaceholderText(/matricule/i);
    const inputPassword = screen.getByPlaceholderText(/mot de passe/i);
    const btnConnexion = screen.getByText(/se connecter/i);

    fireEvent.changeText(inputMatricule, '2023SIL0042');
    fireEvent.changeText(inputPassword, 'monMotDePasseSecurise');
    
    await act(async () => {
      fireEvent.press(btnConnexion);
    });

    // --- TRANSITION VERS L'EMPLOI DU TEMPS ---
    const welcomeMessage = await screen.findByText(/Cyrus/i);
    expect(welcomeMessage).toBeTruthy();

    const btnEmarger = await screen.findByText(/Émarger Arrivée/i);
    await act(async () => {
      fireEvent.press(btnEmarger);
    });

    // --- TRANSITION VERS LE VISAGE ---
    const btnCaptureFace = await screen.findByText(/Capturer mon Visage/i);
    await act(async () => {
      fireEvent.press(btnCaptureFace);
    });

    // --- TRANSITION VERS L'EMPREINTE ---
    const btnScanFingerprint = await screen.findByText(/Scanner mon Empreinte/i);
    await act(async () => {
      fireEvent.press(btnScanFingerprint);
    });
    
    console.log("🎉 Test de flux complet terminé avec succès !");
  });
});