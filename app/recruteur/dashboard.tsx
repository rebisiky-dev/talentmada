import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useAuth } from '../../src/context/AuthContext';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const API_DASHBOARD = 'https://talentmada.com/api/recruteur/dashboard.php';

type Statistiques = {
  nbOffres: number;
  candidatures: number;
};

type CandidatureRecente = {
  id: number;
  nom: string;
  titre: string;
  entreprise: string;
  type_contrat: string;
  date_candidature: string;
};

export default function DashboardRecruteur() {
  const { user, logout } = useAuth();

  const [stats, setStats] = useState<Statistiques>({ nbOffres: 0, candidatures: 0 });
  const [recentes, setRecentes] = useState<CandidatureRecente[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  const showMessage = (msg: string, type: 'success' | 'error' = 'success', duration = 3000) => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => setMessage(''), duration);
  };

  useEffect(() => {
    const fetchDashboard = async () => {
      if (!user?.id) return;

      try {
        const res = await fetch(`${API_DASHBOARD}?id_recruteur=${user.id}`);
        const data = await res.json();

        if (data.success) {
          setStats({
            nbOffres: data.nbOffres ?? 0,
            candidatures: data.totalCandidatures ?? 0,
          });
          setRecentes(data.dernieres_candidatures ?? []);
        } else {
          showMessage(data.message || 'Impossible de charger le dashboard', 'error');
        }
      } catch (err) {
        console.log('Erreur dashboard recruteur:', err);
        showMessage('Erreur réseau. Veuillez réessayer.', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [user]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      {/* MESSAGE */}
      {message ? (
        <View style={[styles.message, messageType === 'success' ? styles.messageSuccess : styles.messageError]}>
          <Text style={styles.messageText}>{message}</Text>
        </View>
      ) : null}

      {/* HEADER */}
      <View style={styles.header}>
        
        <Text style={styles.title}>Bienvenue, {user?.nom ?? 'Recruteur'}</Text>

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

      {/* STATISTIQUES */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Aperçu</Text>
        {loading ? (
          <ActivityIndicator color="#5A2D0C" />
        ) : (
          <>
            <Text style={styles.sectionText}>Offres publiées : {stats.nbOffres}</Text>
            <Text style={styles.sectionText}>Candidatures reçues : {stats.candidatures}</Text>
          </>
        )}
      </View>

      {/* DERNIÈRES CANDIDATURES */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Dernières candidatures</Text>
        {loading ? (
          <ActivityIndicator color="#5A2D0C" />
        ) : recentes.length === 0 ? (
          <Text style={styles.sectionText}>Aucune candidature récente</Text>
        ) : (
          recentes.slice(0, 3).map((c) => (
            <View key={c.id} style={styles.jobCard}>
              <View style={{ flex: 1 }}>
                <Text style={styles.jobTitle}>{c.titre}</Text>
                <Text style={styles.jobCompany}>{c.entreprise}</Text>
                <Text style={styles.jobContract}>{c.type_contrat}</Text>
                <Text style={styles.jobDate}>{new Date(c.date_candidature).toLocaleDateString('fr-FR')}</Text>
              </View>
              {/* Status en icône à droite */}
              <View style={styles.statusIcon}>
                <Ionicons name="checkmark-done-outline" size={24} color="#0A7CFF" />
              </View>
            </View>
          ))
        )}
      </View>

      {/* CONSEIL */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Conseil</Text>
        <Text style={styles.sectionText}>
          Publiez des offres claires et précises pour attirer les meilleurs talents.
        </Text>
      </View>
    </ScrollView>
  );
}

const NOIR = '#000';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF', padding: 20 },
  message: { padding: 12, borderRadius: 10, marginBottom: 15 },
  messageSuccess: { backgroundColor: '#D4EDDA', borderColor: '#28A745', borderWidth: 1 },
  messageError: { backgroundColor: '#F8D7DA', borderColor: '#DC3545', borderWidth: 1 },
  messageText: { color: '#000', textAlign: 'center', fontWeight: '600' },
  header: { alignItems: 'center', marginBottom: 25 },
  logo: { width: 120, height: 50, marginBottom: 10 },
  title: { fontSize: 20, fontWeight: 'bold', color: NOIR },
  logoutIcon: { position: 'absolute', right: 0, top: 10 },
  section: { marginBottom: 20, padding: 15, backgroundColor: '#F5F7FA', borderRadius: 12 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  sectionText: { fontSize: 14, color: '#555' },

  // ================= JOB CARD =================
  jobCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    // Shadow iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Shadow Android
    elevation: 3,
  },
  jobTitle: { fontSize: 15, fontWeight: 'bold', color: '#000', marginBottom: 3 },
  jobCompany: { fontSize: 13, color: '#0A7CFF', marginBottom: 3 },
  jobContract: { fontSize: 12, color: '#555', marginBottom: 3 },
  jobDate: { fontSize: 12, color: '#999', textAlign: 'right' },
  statusIcon: { justifyContent: 'center', alignItems: 'center' },
});
