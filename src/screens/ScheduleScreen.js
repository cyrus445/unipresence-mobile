// src/screens/ScheduleScreen.js
import React, { useEffect } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  ActivityIndicator, SafeAreaView, RefreshControl, StatusBar
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import useAuthStore from '../stores/authStore';
import useScheduleStore from '../stores/scheduleStore';
import usePresenceStore from '../stores/presenceStore';
import COLORS from '../config/colors';

export default function ScheduleScreen() {
  const navigation = useNavigation();
  
  // Consommation des différents stores Zustand
  const { token, student, logout } = useAuthStore();
  const { schedule, isLoading, error, fetchSchedule } = useScheduleStore();
  const { setActiveCours } = usePresenceStore();

  // Chargement initial des données au montage du composant
  useEffect(() => {
    if (token) {
      fetchSchedule(token);
    }
  }, [token]);

  const handleRefresh = () => {
    if (token) fetchSchedule(token);
  };

  // Déclenchement de la procédure biométrique (Étape 1 : Visage)
  const startEmargement = (cours, type) => {
    setActiveCours(cours, type); // Initialise le store avec le cours actif et le mode (arrival/departure)
    navigation.navigate('FaceRecognition'); // Redirection vers l'écran caméra
  };

  // Rendu de chaque carte de cours
  const renderCourseItem = ({ item }) => {
    // Détermination de la couleur et du libellé du badge de présence
    let badgeColor = '#7F8C8D';
    let badgeText = 'Non émargé';

    if (item.presence_statut === 'present') {
      badgeColor = '#2ECC71';
      badgeText = 'Présent';
    } else if (item.presence_statut === 'retard') {
      badgeColor = '#E67E22';
      badgeText = 'En Retard';
    } else if (item.presence_statut === 'absent') {
      badgeColor = '#E74C3C';
      badgeText = 'Absent';
    }

    return (
      <View style={styles.courseCard}>
        {/* Colonne Gauche : Horaires */}
        <View style={styles.timeColumn}>
          <Text style={styles.timeText}>{item.heure_debut?.substring(0, 5)}</Text>
          <Text style={styles.timeDivider}>|</Text>
          <Text style={styles.timeText}>{item.heure_fin?.substring(0, 5)}</Text>
        </View>

        {/* Colonne Droite : Détails du cours & Actions */}
        <View style={styles.detailsWrapper}>
          <Text style={styles.courseTitle} numberOfLines={2}>{item.intitule}</Text>
          <Text style={styles.subText}>👨‍🏫 {item.enseignant}</Text>
          <Text style={styles.subText}>📍 {item.salle}</Text>

          {/* Badge de statut */}
          <View style={[styles.statusBadge, { borderColor: badgeColor }]}>
            <Text style={[styles.statusText, { color: badgeColor }]}>{badgeText.toUpperCase()}</Text>
          </View>

          {/* Boutons d'émargement contextuels */}
          {item.presence_statut !== 'present' && (
            <View style={styles.actionsWrapper}>
              <TouchableOpacity 
                style={styles.actionBtn} 
                onPress={() => startEmargement(item, 'arrival')}
              >
                <Text style={styles.actionBtnText}>Émarger Arrivée</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.actionBtn, styles.departureBtn]} 
                onPress={() => startEmargement(item, 'departure')}
              >
                <Text style={styles.actionBtnText}>Émarger Départ</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      
      {/* En-tête personnalisé */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>Bonjour,</Text>
          <Text style={styles.studentName}>
            {student ? `${student.prenom} ${student.nom}` : 'Étudiant'}
          </Text>
        </View>
        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutBtnText}>Quitter</Text>
        </TouchableOpacity>
      </View>

      {/* Gestion des différents états de l'écran */}
      {isLoading && schedule.length === 0 ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={COLORS.secondary} />
          <Text style={styles.loadingText}>Mise à jour de votre emploi du temps...</Text>
        </View>
      ) : error ? (
        <View style={styles.centered}>
          <Text style={styles.errorText}>🔴 {error}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={handleRefresh}>
            <Text style={styles.retryBtnText}>Réessayer</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={schedule}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderCourseItem}
          contentContainerStyle={styles.listContainer}
          refreshControl={
            <RefreshControl
              refreshing={isLoading}
              onRefresh={handleRefresh}
              tintColor={COLORS.secondary}
              colors={[COLORS.secondary]}
              progressBackgroundColor={COLORS.cardBg}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Aucun cours programmé pour cette semaine.</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    paddingVertical: 16, 
    borderBottomWidth: 1, 
    borderBottomColor: '#252538', 
    backgroundColor: '#1E1E2C' 
  },
  welcome: { color: COLORS.gray, fontSize: 13, fontWeight: '600' },
  studentName: { color: COLORS.white, fontSize: 18, fontWeight: '800', marginTop: 2 },
  logoutBtn: { backgroundColor: 'rgba(231,76,60,0.15)', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 8 },
  logoutBtnText: { color: '#E74C3C', fontSize: 13, fontWeight: '700' },
  
  listContainer: { padding: 16, paddingBottom: 30 },
  courseCard: { 
    flexDirection: 'row', 
    backgroundColor: '#1E1E2C', 
    borderRadius: 16, 
    padding: 16, 
    marginBottom: 14, 
    borderWidth: 1, 
    borderColor: '#2D2D44' 
  },
  timeColumn: { 
    alignItems: 'center', 
    justifyContent: 'center', 
    paddingRight: 16, 
    borderRightWidth: 1, 
    borderRightColor: '#2D2D44', 
    width: 70 
  },
  timeText: { color: COLORS.white, fontSize: 14, fontWeight: '700' },
  timeDivider: { color: COLORS.secondary, marginVertical: 2, opacity: 0.6, fontSize: 14, fontWeight: 'bold' },
  
  detailsWrapper: { flex: 1, paddingLeft: 16 },
  courseTitle: { color: COLORS.secondary, fontSize: 16, fontWeight: '800', marginBottom: 6 },
  subText: { color: COLORS.gray, fontSize: 13, marginTop: 4 },
  statusBadge: { borderWidth: 1, borderRadius: 6, paddingVertical: 4, paddingHorizontal: 8, alignSelf: 'flex-start', marginTop: 10 },
  statusText: { fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },
  
  actionsWrapper: { flexDirection: 'row', marginTop: 14, gap: 10 },
  actionBtn: { flex: 1, backgroundColor: COLORS.secondary, borderRadius: 8, height: 38, justifyContent: 'center', alignItems: 'center' },
  actionBtnText: { color: COLORS.primary, fontSize: 12, fontWeight: '800' },
  departureBtn: { backgroundColor: '#3498DB' },
  
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  loadingText: { color: COLORS.gray, marginTop: 12, fontSize: 14, textAlign: 'center' },
  errorText: { color: '#E74C3C', fontSize: 14, textAlign: 'center', fontWeight: '600' },
  retryBtn: { marginTop: 16, backgroundColor: COLORS.secondary, paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  retryBtnText: { color: COLORS.primary, fontWeight: '700', fontSize: 14 },
  
  emptyContainer: { paddingVertical: 60, alignItems: 'center' },
  emptyText: { color: COLORS.gray, fontSize: 14, textAlign: 'center' }
});