import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, ActivityIndicator } from 'react-native';
import { useAuth } from '../../src/context/AuthContext';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const API_CANDIDATURES = 'https://talentmada.com/api/candidatures/candidatures.php';

type Candidature = {
  id: number;
  titre: string;
  entreprise: string;
  statut: string;
  date_candidature: string;
};

export default function DashboardCandidat() {
  const { user, logout } = useAuth();
  const [candidatures, setCandidatures] = useState<Candidature[]>([]);
  const [loading, setLoading] = useState(false);

  // 🔥 Fetch candidatures à chaque ouverture du dashboard
  useEffect(() => {
    const fetchCandidatures = async () => {
      if (!user?.id) return;

      setLoading(true);
      try {
        const response = await fetch(`${API_CANDIDATURES}?id_candidat=${user.id}`);
        const data = await response.json();

        if (data.success) {
          setCandidatures(data.candidatures);
        } else {
          console.log('Erreur API candidatures:', data.message);
          setCandidatures([]);
        }
      } catch (error) {
        console.log('Erreur réseau candidatures:', error);
        setCandidatures([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCandidatures();
  }, [user]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      {/* HEADER */}
      <View style={styles.header}>
        <Image
          source={require('../../assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>Bienvenue, {user?.nom ?? 'Candidat'} !</Text>

        {/* Icône déconnexion */}
        {user && (
          <TouchableOpacity
            style={styles.logoutIcon}
            onPress={() => {
              logout();
              router.replace('/(auth)/login');
            }}
          >
            <Ionicons name="log-out-outline" size={28} color="#0A2A52" />
          </TouchableOpacity>
        )}
      </View>

      {/* Résumé des candidatures */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mes candidatures</Text>
        {loading ? (
          <ActivityIndicator size="small" color="#5A2D0C" />
        ) : (
          <Text style={styles.sectionText}>
            Vous avez {candidatures.length} candidature{candidatures.length > 1 ? 's' : ''} en cours
          </Text>
        )}

        {/* 🔹 Liste rapide des 3 dernières candidatures */}
        {candidatures.slice(0, 3).map((c) => (
          <Text key={c.id} style={styles.candidatureItem}>
            {c.titre} - {c.entreprise} ({c.statut})
          </Text>
        ))}
      </View>

      {/* Conseils */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Conseils</Text>
        <Text style={styles.sectionText}>
          Mettez régulièrement à jour votre CV et lettre de motivation pour augmenter vos chances !
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20,  paddingBottom: 110,
 },

  header: {
    alignItems: 'center',
    marginBottom: 25,
    position: 'relative',
  },
  logo: { width: 120, height: 50, marginBottom: 10 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#000' },

  logoutIcon: {
    position: 'absolute',
    top: 0,
    right: 0,
    padding: 5,
  },

  section: {
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#F5F7FA',
    borderRadius: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  sectionText: { fontSize: 14, color: '#555' },
  candidatureItem: { fontSize: 13, color: '#0A7CFF', marginTop: 4 },
});
