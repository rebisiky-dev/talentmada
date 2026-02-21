import React, { useEffect, useState, useContext } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useAuth } from '../../src/context/AuthContext';

const API_CANDIDATURES = 'https://talentmada.com/api/candidatures/candidatures.php';

export default function CandidaturesScreen() {
  const { user } = useAuth();
  const [candidatures, setCandidatures] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) fetchCandidatures();
  }, [user]);

  const fetchCandidatures = async () => {
    try {
      const response = await fetch(`${API_CANDIDATURES}?id_candidat=${user.id}`);
      const data = await response.json();

      if (data.success) {
        setCandidatures(data.candidatures);
      } else {
        console.warn('Erreur API:', data.message);
      }
    } catch (error) {
      console.error('Erreur chargement candidatures', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" style={{ marginTop: 40 }} color="#5A2D0C" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mes candidatures</Text>

      <FlatList
        data={candidatures}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.job}>{item.titre}</Text>
            <Text style={styles.company}>{item.entreprise}</Text>
            <Text style={styles.location}>{item.lieu} - {item.pays}</Text>
            <Text style={styles.salary}>{item.salaire}</Text>
            <Text
              style={[
                styles.status,
                item.statut === 'Accepté' && styles.accepted,
                item.statut === 'Refusé' && styles.refused,
              ]}
            >
              {item.statut}
            </Text>
            <Text style={styles.date}>
              {new Date(item.date_candidature).toLocaleDateString()}
            </Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Aucune candidature trouvée</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F5F7FA' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  card: { backgroundColor: '#FFF', padding: 14, borderRadius: 12, marginBottom: 12, elevation: 2 },
  job: { fontSize: 16, fontWeight: 'bold' },
  company: { color: '#555', marginTop: 4 },
  location: { color: '#777', marginTop: 2 },
  salary: { color: '#555', marginTop: 2 },
  status: { marginTop: 6, fontWeight: '700', color: '#0A7CFF' },
  accepted: { color: 'green' },
  refused: { color: 'red' },
  date: { marginTop: 4, fontSize: 12, color: '#777' },
  empty: { textAlign: 'center', marginTop: 30, color: '#666' },
});
