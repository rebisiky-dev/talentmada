import React, { useContext, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity
} from 'react-native';
import { useAuth } from '../../src/context/AuthContext';
import * as Linking from 'expo-linking';

const API = 'https://talentmada.com/api/recruteur/candidatures.php';

type Candidature = {
  id: number;
  candidat: number;
  offre: string;
  statut: string;
  date_candidature: string;
};
const voirCV = async (id: number) => {
  const res = await fetch(`https://talentmada.com/api/recruteur/get-cv.php?id=${id}`);
  const data = await res.json();

  if (data.success) {
    Linking.openURL(`https://talentmada.com/api/uploads/${data.cv}`);
  }
};

export default function CandidaturesRecruteur() {
  const { user } = useAuth();
  const [data, setData] = useState<Candidature[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) return;

    fetch(`${API}?id_recruteur=${user.id}`)
      .then(res => res.json())
      .then(json => {
        if (json.success) setData(json.candidatures);
      })
      .finally(() => setLoading(false));
  }, [user]);

    const updateStatut = async (id: number, statut: string) => {
    await fetch('https://talentmada.com/api/recruteur/update-candidature.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, statut }),
    });

    setData(prev =>
      prev.map(c =>
        c.id === id ? { ...c, statut } : c
      )
    );
    };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Candidatures reçues</Text>

      {loading ? (
        <ActivityIndicator color="#5A2D0C" />
      ) : data.length === 0 ? (
        <Text style={styles.empty}>Aucune candidature reçue</Text>
      ) : (
        data.map(item => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.candidat}>{item.candidat}</Text>
            <Text style={styles.offre}>{item.offre}</Text>
            <Text style={styles.meta}>
              📅 {item.date_candidature} • {item.statut}
            </Text>
              <TouchableOpacity
              style={[styles.actionBtn, styles.accept]}
              onPress={() => updateStatut(item.id, 'acceptee')}
              >
              <Text style={styles.actionText}>Accepter</Text>
              </TouchableOpacity>

              <TouchableOpacity
              style={[styles.actionBtn, styles.refuse]}
              onPress={() => updateStatut(item.id, 'refusee')}
              >
              <Text style={styles.actionText}>Refuser</Text>
              </TouchableOpacity>
              <TouchableOpacity
              style={styles.cvBtn}
              onPress={() => voirCV(item.id)}
              >
              <Text style={styles.cvText}>Voir CV</Text>
              </TouchableOpacity>

          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
      actionBtn: {
      paddingVertical: 10,
      borderRadius: 8,
      marginTop: 8,
      alignItems: 'center',
    },

    accept: {
      backgroundColor: '#2ECC71', // vert succès
    },

    refuse: {
      backgroundColor: '#E74C3C', // rouge refus
    },

    actionText: {
      color: '#FFF',
      fontWeight: 'bold',
      fontSize: 14,
    },

    cvBtn: {
      marginTop: 10,
      paddingVertical: 10,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#5A2D0C',
      alignItems: 'center',
      backgroundColor: '#FFF',
    },

    cvText: {
      color: '#5A2D0C',
      fontWeight: '600',
      fontSize: 14,
    },

  container: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  empty: {
    textAlign: 'center',
    color: '#777',
    marginTop: 40,
  },
  card: {
    backgroundColor: '#F5F7FA',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  candidat: {
    fontWeight: 'bold',
    fontSize: 15,
    color: '#000',
  },
  offre: {
    fontSize: 14,
    marginTop: 4,
  },
  meta: {
    fontSize: 12,
    color: '#666',
    marginTop: 6,
  },
});
