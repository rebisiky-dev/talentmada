import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet
} from 'react-native';

const API = 'https://talentmada.com/api/admin/admin_users.php?key=talentmada_admin_2026_prochegustavesamborymihetsiketsikyfaramalalamihetsikyabysofinyiorebisikyjeanmarieniterakyteloRoussinLazakelyTsymanaMbalyvazaharoamipetrakyambohitsabomampirafyroatelosamivavahyipetrahandraha';
const UPDATE_API = 'https://talentmada.com/api/admin/admin_update_user.php?key=talentmada_admin_2026_prochegustavesamborymihetsiketsikyfaramalalamihetsikyabysofinyiorebisikyjeanmarieniterakyteloRoussinLazakelyTsymanaMbalyvazaharoamipetrakyambohitsabomampirafyroatelosamivavahyipetrahandraha';
type UserRole = 'admin' | 'recruteur' | 'candidat';
type User = {
  id: number;
  nom: string;
  email: string;
  telephone: string;
  role: UserRole;
  date_creation: string;
};

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(json => {
        if (json.success) setUsers(json.users);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleAction = async (id: number, action: 'supprimer' | 'changer_role', role?: UserRole) => {
  const body: any = { id, action };
  if (role) body.role = role;

  await fetch(UPDATE_API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  setUsers(prev =>
    prev.map(u =>
      u.id === id
        ? role ? { ...u, role } : u
        : u
    ).filter(u => action === 'supprimer' ? u.id !== id : true)
  );
};

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Gestion des utilisateurs</Text>

      {loading ? <ActivityIndicator color="#5A2D0C" /> :
        users.length === 0 ? <Text style={styles.empty}>Aucun utilisateur</Text> :
        users.map(user => (
          <View key={user.id} style={styles.card}>
            <Text style={styles.nom}>{user.nom} ({user.role})</Text>
            <Text style={styles.email}>{user.email}</Text>
            <Text style={styles.telephone}> {user.telephone}</Text>
            <Text style={styles.meta}> {user.date_creation}</Text>

            <View style={styles.actions}>
              <TouchableOpacity style={[styles.btn, styles.admin]} onPress={() => handleAction(user.id,'changer_role','admin')}>
                <Text style={styles.btnText}>Admin</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.btn, styles.recruteur]} onPress={() => handleAction(user.id,'changer_role','recruteur')}>
                <Text style={styles.btnText}>Recruteur</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.btn, styles.candidat]} onPress={() => handleAction(user.id,'changer_role','candidat')}>
                <Text style={styles.btnText}>Candidat</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.btn, styles.delete]} onPress={() => handleAction(user.id,'supprimer')}>
                <Text style={styles.btnText}>Supprimer</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      }
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#FFF', padding:20 },
  title: { fontSize:20, fontWeight:'bold', marginBottom:20 },
  empty: { textAlign:'center', color:'#777', marginTop:40 },
  card: { backgroundColor:'#F5F7FA', padding:15, borderRadius:12, marginBottom:12 },
  nom: { fontWeight:'bold', fontSize:16, color:'#000' },
  email: { fontSize:14, color:'#555', marginTop:2 },
  telephone: { fontSize:14, color:'#555', marginTop:2 },
  meta: { fontSize:12, color:'#666', marginTop:6 },
  actions: { flexDirection:'row', flexWrap:'wrap', marginTop:10, justifyContent:'space-between' },
  btn: { paddingVertical:8, paddingHorizontal:12, borderRadius:8, marginTop:5 },
  admin: { backgroundColor:'#8ba042' },
  recruteur: { backgroundColor:'#614040' },
  candidat: { backgroundColor:'#44866d' },
  delete: { backgroundColor:'#a04545' },
  btnText: { color:'#FFF', fontWeight:'bold' },
});
