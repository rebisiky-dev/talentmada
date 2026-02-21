import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet
} from 'react-native';

const API = 'https://talentmada.com/api/admin/admin_offres.php?key=talentmada_admin_2026_prochegustavesamborymihetsiketsikyfaramalalamihetsikyabysofinyiorebisikyjeanmarieniterakyteloRoussinLazakelyTsymanaMbalyvazaharoamipetrakyambohitsabomampirafyroatelosamivavahyipetrahandraha';
const UPDATE_API = 'https://talentmada.com/api/admin/admin_update_offre.php?key=talentmada_admin_2026_prochegustavesamborymihetsiketsikyfaramalalamihetsikyabysofinyiorebisikyjeanmarieniterakyteloRoussinLazakelyTsymanaMbalyvazaharoamipetrakyambohitsabomampirafyroatelosamivavahyipetrahandraha';

type Offre = {
  id: number;
  titre: string;
  description: string;
  lieu: string;
  salaire: string;
  date_publication: string;
  recruteur: string;
};

export default function AdminOffres() {
  const [offres, setOffres] = useState<Offre[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOffres = async () => {
      try {
        const res = await fetch(API);
        const json = await res.json();
        if (json.success) setOffres(json.offres);
      } catch (e) {
        console.log("Erreur chargement offres:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchOffres();
  }, []);

  const handleAction = async (id: number, action: 'activer' | 'desactiver' | 'supprimer') => {
    try {
      await fetch(UPDATE_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action })
      });

      // Mise à jour locale
      setOffres(prev =>
        prev.filter(o => action === 'supprimer' ? o.id !== id : true)
      );
    } catch (e) {
      console.log("Erreur action offre:", e);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Toutes les offres</Text>

      {loading ? (
        <ActivityIndicator color="#5A2D0C" size={30} />
      ) : offres.length === 0 ? (
        <Text style={styles.empty}>Aucune offre trouvée</Text>
      ) : (
        offres.map(item => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.titre}>{item.titre}</Text>
            <Text style={styles.meta}>
              {item.date_publication} • {item.recruteur}
            </Text>
            <Text style={styles.desc}>{item.description}</Text>
            <Text style={styles.desc}>
             {item.lieu} • {item.salaire}
            </Text>

            <View style={styles.actions}>
              <TouchableOpacity
                style={[styles.btn, styles.activate]}
                onPress={() => handleAction(item.id, 'activer')}
              >
                <Text style={styles.btnText}>Activer</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.btn, styles.deactivate]}
                onPress={() => handleAction(item.id, 'desactiver')}
              >
                <Text style={styles.btnText}>Désactiver</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.btn, styles.delete]}
                onPress={() => handleAction(item.id, 'supprimer')}
              >
                <Text style={styles.btnText}>Supprimer</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#000' },
  empty: { textAlign: 'center', color: '#777', marginTop: 40, fontSize: 16 },
  card: { backgroundColor: '#F5F7FA', padding: 15, borderRadius: 12, marginBottom: 12 },
  titre: { fontWeight: 'bold', fontSize: 16, color: '#000' },
  meta: { fontSize: 12, color: '#666', marginTop: 6 },
  desc: { fontSize: 13, color: '#555', marginTop: 4 },
  actions: { flexDirection: 'row', marginTop: 12, justifyContent: 'space-between' },
  btn: { flex: 1, paddingVertical: 10, marginHorizontal: 4, borderRadius: 8, alignItems: 'center' },
  activate: { backgroundColor: '#478e58' },   // vert TalentMada pour activer
  deactivate: { backgroundColor: '#544722' }, // orange pour désactiver
  delete: { backgroundColor: '#9a4c54' },     // rouge pour supprimer
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
});
