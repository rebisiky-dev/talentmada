import React, { useState, useContext, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Platform, Linking, ScrollView } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import axios from 'axios';
import { useAuth } from '../../src/context/AuthContext';

const API_UPLOAD = 'https://talentmada.com/api/upload_dossiers.php';
const API_LIST = 'https://talentmada.com/api/get_dossiers.php';
const BASE_URL = 'https://talentmada.com/api/uploads/';

type UploadedFiles = {
  cv?: string;
  lm?: string;
};

export default function DossiersScreen() {
  const { user } = useAuth();

  const [cv, setCv] = useState<any>(null);
  const [lm, setLm] = useState<any>(null);

  const [uploaded, setUploaded] = useState<UploadedFiles>({});
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  // ======= FETCH DOSSIERS EXISTANTS =======
  const fetchDossiers = async () => {
    if (!user?.id) return;
    setFetching(true);
    try {
      const { data } = await axios.get(`${API_LIST}?user_id=${user.id}`);
      if (data.success) {
        setUploaded({
          cv: data.dossiers.cv ?? undefined,
          lm: data.dossiers.lm ?? undefined,
        });
      }
    } catch (err) {
      console.log('FETCH DOSSIERS ERROR:', err);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchDossiers();
  }, []);

  // ======= PICK FILE =======
  const pickFile = async (type: 'cv' | 'lm') => {
    const result = await DocumentPicker.getDocumentAsync({
      type: 'application/pdf',
      copyToCacheDirectory: true,
    });
    if (result.type === 'success') {
      type === 'cv' ? setCv(result) : setLm(result);
    }
  };

  // ======= UPLOAD FILES =======
  const uploadFiles = async () => {
    setMessage(null);

    if (!user?.id) {
      setMessage({ type: 'error', text: 'Utilisateur non connecté' });
      return;
    }
    if (!cv || !lm) {
      setMessage({ type: 'error', text: 'Veuillez sélectionner le CV et la lettre de motivation' });
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append('user_id', String(user.id));

    formData.append('cv', {
      uri: Platform.OS === 'ios' ? cv.uri.replace('file://', '') : cv.uri,
      name: cv.name ?? 'cv.pdf',
      type: 'application/pdf',
    } as any);

    formData.append('lm', {
      uri: Platform.OS === 'ios' ? lm.uri.replace('file://', '') : lm.uri,
      name: lm.name ?? 'lm.pdf',
      type: 'application/pdf',
    } as any);

    try {
      const { data } = await axios.post(API_UPLOAD, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (data.success) {
        setUploaded({ cv: data.cv, lm: data.lm });
        setMessage({ type: 'success', text: 'Documents envoyés avec succès' });

        // reset pickers
        setCv(null);
        setLm(null);
      } else {
        setMessage({ type: 'error', text: data.message || 'Erreur serveur' });
      }
    } catch (e: any) {
      console.log('UPLOAD ERROR:', e);
      setMessage({
        type: 'error',
        text: e.response?.data?.message || 'Échec de l’envoi des fichiers',
      });
    } finally {
      setLoading(false);
    }
  };

  // ======= OPEN PDF =======
  const openFile = (filename: string) => {
    Linking.openURL(BASE_URL + filename).catch(err => console.error('Erreur ouverture fichier:', err));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      <Text style={styles.title}>Mes Dossiers</Text>

      {message && (
        <Text style={[styles.message, message.type === 'success' ? styles.success : styles.error]}>
          {message.text}
        </Text>
      )}

      {/* FORMULAIRE UPLOAD => DISPARAÎT SI FICHIERS EXISTENT */}
      {!uploaded.cv && !uploaded.lm && (
        <>
          <TouchableOpacity style={styles.button} onPress={() => pickFile('cv')}>
            <Text style={styles.buttonText}>{cv?.name || 'Choisir CV (PDF)'}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={() => pickFile('lm')}>
            <Text style={styles.buttonText}>{lm?.name || 'Choisir Lettre de Motivation'}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.uploadBtn, loading && { opacity: 0.6 }]}
            onPress={uploadFiles}
            disabled={loading}
          >
            {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.uploadText}>Envoyer</Text>}
          </TouchableOpacity>
        </>
      )}

      {/* LISTE DES DOSSIERS */}
      <View style={{ marginTop: 20 }}>
        <Text style={styles.sectionTitle}>Documents disponibles</Text>
        {fetching ? (
          <ActivityIndicator size="large" color="#5A2D0C" style={{ marginTop: 10 }} />
        ) : !uploaded.cv && !uploaded.lm ? (
          <Text style={styles.empty}>Aucun document disponible</Text>
        ) : (
          <>
{uploaded.cv && (
  <View style={styles.docRow}>
    <Text style={styles.fileName}>📄 {uploaded.cv}</Text>
    <TouchableOpacity style={styles.viewBtn} onPress={() => openFile(uploaded.cv)}>
      <Text style={styles.viewText}>Voir</Text>
    </TouchableOpacity>
  </View>
)}
{uploaded.lm && (
  <View style={styles.docRow}>
    <Text style={styles.fileName}>📄 {uploaded.lm}</Text>
    <TouchableOpacity style={styles.viewBtn} onPress={() => openFile(uploaded.lm)}>
      <Text style={styles.viewText}>Voir</Text>
    </TouchableOpacity>
  </View>
)}

          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  docRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  backgroundColor: '#FFF',
  paddingVertical: 12,
  paddingHorizontal: 15,
  borderRadius: 30,
  borderWidth: 1,
  borderColor: '#5A2D0C',
  marginBottom: 12,
  elevation: 2,
},

fileName: {
  flex: 1,
  color: '#000',
  fontWeight: 'bold',
  fontSize: 14,
},

viewBtn: {
  backgroundColor: '#000',
  paddingVertical: 8,
  paddingHorizontal: 16,
  borderRadius: 25,
  marginLeft: 10,
},

viewText: {
  color: '#FFF',
  fontWeight: 'bold',
  fontSize: 14,
  textAlign: 'center',
},

  container: { flex: 1, padding: 16, backgroundColor: '#F5F7FA' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },

  message: { padding: 10, borderRadius: 8, marginBottom: 15, textAlign: 'center', fontWeight: '500' },
  success: { backgroundColor: '#DFF5E3', color: '#1B7A3C' },
  error: { backgroundColor: '#FDE2E2', color: '#A40000' },

  button: { borderWidth: 1, borderColor: '#5A2D0C', borderRadius: 30, padding: 12, marginBottom: 12 },
  buttonText: { color: '#000', textAlign: 'center' },

  uploadBtn: { backgroundColor: '#000', padding: 14, borderRadius: 30, marginTop: 10, alignItems: 'center' },
  uploadText: { color: '#FFF', fontWeight: '600' },

  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  empty: { color: '#666', textAlign: 'center', marginTop: 10 },

  docButton: { backgroundColor: '#FFF', padding: 14, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#5A2D0C' },
  docText: { color: '#5A2D0C', fontWeight: 'bold', textAlign: 'center' },
});
