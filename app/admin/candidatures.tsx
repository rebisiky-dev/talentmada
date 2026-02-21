import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet
} from 'react-native';
import * as Linking from 'expo-linking';

const API = 'https://talentmada.com/api/admin/candidatures.php?key=talentmada_admin_2026_prochegustavesamborymihetsiketsikyfaramalalamihetsikyabysofinyiorebisikyjeanmarieniterakyteloRoussinLazakelyTsymanaMbalyvazaharoamipetrakyambohitsabomampirafyroatelosamivavahyipetrahandraha';
const UPDATE_API = 'https://talentmada.com/api/admin/admin_update_candidature.php?key=talentmada_admin_2026_prochegustavesamborymihetsiketsikyfaramalalamihetsikyabysofinyiorebisikyjeanmarieniterakyteloRoussinLazakelyTsymanaMbalyvazaharoamipetrakyambohitsabomampirafyroatelosamivavahyipetrahandraha';

type Candidature = {
  id: number;
  candidat: string;
  offre: string;
  statut: string;
  date_candidature: string;
};

export default function AdminCandidatures() {
  const [data, setData] = useState<Candidature[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(json => {
        if (json.success) setData(json.candidatures);
      })
      .finally(() => setLoading(false));
  }, []);

  const updateStatut = async (id: number, statut: string) => {
    await fetch(UPDATE_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, statut })
    });

    setData(prev =>
      prev.map(c => c.id === id ? { ...c, statut } : c)
    );
  };

  const voirCV = (id: number) => {
    Linking.openURL(`https://talentmada.com/api/admin/get-cv.php?id=${id}`);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Candidatures Admin</Text>

      {loading ? <ActivityIndicator color="#5A2D0C" /> :
        data.length === 0 ? <Text style={styles.empty}>Aucune candidature</Text> :
        data.map(item => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.candidat}>{item.candidat}</Text>
            <Text style={styles.offre}>{item.offre}</Text>
            <Text style={styles.meta}>📅 {item.date_candidature} • {item.statut}</Text>

            <View style={styles.actions}>
              <TouchableOpacity style={[styles.actionBtn, styles.accept]} onPress={() => updateStatut(item.id, 'acceptee')}>
                <Text style={styles.actionText}>Accepter</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.actionBtn, styles.refuse]} onPress={() => updateStatut(item.id, 'refusee')}>
                <Text style={styles.actionText}>Refuser</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.cvBtn} onPress={() => voirCV(item.id)}>
                <Text style={styles.cvText}>Voir CV</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      }
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF', padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  empty: { textAlign: 'center', color: '#777', marginTop: 40 },
  card: { backgroundColor: '#F5F7FA', padding: 15, borderRadius: 12, marginBottom: 12 },
  candidat: { fontWeight: 'bold', fontSize: 15, color: '#000' },
  offre: { fontSize: 14, marginTop: 4 },
  meta: { fontSize: 12, color: '#666', marginTop: 6 },
  actions: { flexDirection: 'row', marginTop: 10, justifyContent: 'space-between' },
  actionBtn: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  accept: { backgroundColor: '#28A745' },
  refuse: { backgroundColor: '#DC3545' },
  cvBtn: { backgroundColor: '#0A7CFF', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  actionText: { color: '#FFF', fontWeight: 'bold' },
  cvText: { color: '#FFF', fontWeight: 'bold' },
});
