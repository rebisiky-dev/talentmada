import React, { useEffect, useState, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/context/AuthContext';
import { AppHeader } from '../../components/AppHeader';
import { router } from 'expo-router';

const API_STATS = 'https://talentmada.com/api/admin/stats.php?key=talentmada_admin_2026_prochegustavesamborymihetsiketsikyfaramalalamihetsikyabysofinyiorebisikyjeanmarieniterakyteloRoussinLazakelyTsymanaMbalyvazaharoamipetrakyambohitsabomampirafyroatelosamivavahyipetrahandraha';

type Stats = {
  users: number;
  recruteurs: number;
  candidats: number;
  offres: number;
  candidatures: number;
};

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const res = await fetch(API_STATS);
      const json = await res.json();
      if (json.success) {
        setStats(json.data);
      }
    } catch (e) {
      console.log('Erreur stats admin', e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  
  const quickNav = [
    { label: 'Accueil', route: '../(tabs)/' }
  ];

  return (
    <ScrollView style={styles.container}>
      <AppHeader title="Tableau de board Admin" />
      
            {/* Quick Actions */}
            <View style={styles.quickActions}>
              {quickNav.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.button}
                  onPress={() => router.push(item.route)}
                >
                  <Text style={styles.buttonText}>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

      {/* HEADER */}
      <Text style={styles.title}>Tableau de bord Admin</Text>
      <Text style={styles.subtitle}>
        Vue globale de la plateforme Talent Mada
      </Text>

      {/* STATS */}
      <View style={styles.grid}>
        <StatCard
          icon="people-outline"
          label="Utilisateurs"
          value={stats?.users ?? 0}
        />
        <StatCard
          icon="business-outline"
          label="Recruteurs"
          value={stats?.recruteurs ?? 0}
        />
        <StatCard
          icon="person-outline"
          label="Candidats"
          value={stats?.candidats ?? 0}
        />
        <StatCard
          icon="briefcase-outline"
          label="Offres"
          value={stats?.offres ?? 0}
        />
        <StatCard
          icon="document-text-outline"
          label="Candidatures"
          value={stats?.candidatures ?? 0}
        />
      </View>
    </ScrollView>
  );
}

/* ================= COMPONENT ================= */

function StatCard({
  icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: number;
}) {
  return (
    <View style={styles.card}>
      <Ionicons name={icon} size={26} color="#000" />
      <Text style={styles.cardValue}>{value}</Text>
      <Text style={styles.cardLabel}>{label}</Text>
    </View>
  );
}

/* ================= STYLES (Talent Mada) ================= */

const styles = StyleSheet.create({
    quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  
  button: {
    borderWidth: 2,
    borderColor: '#5A2D0C',
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 15,
    minWidth: 90,
    alignItems: 'center',
  },
  buttonText: {
    color: '#5A2D0C',
    fontWeight: 'bold',
  },
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 16,
  },

  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },

  subtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 16,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '48%',
    backgroundColor: '#FFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    elevation: 3,
  },

  cardValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 10,
  },

  cardLabel: {
    fontSize: 13,
    color: '#777',
    marginTop: 4,
  },
});
