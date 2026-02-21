import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { useAuth } from '../../src/context/AuthContext';
import axios from 'axios';

const API_UPDATE_PROFILE =
  'https://talentmada.com/api/recruteur/update-recruteur.php';

export default function ProfileRecruteur() {
  const { user, setUser } = useAuth();

  const [nom, setNom] = useState(user?.nom ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [telephone, setTelephone] = useState(user?.telephone ?? '');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] =
    useState<'success' | 'error'>('success');

  const showMessage = (
    msg: string,
    type: 'success' | 'error' = 'success',
    duration = 3000
  ) => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => setMessage(''), duration);
  };

  const handleUpdate = async () => {
    if (!user) {
      showMessage('Utilisateur non connecté', 'error');
      return;
    }

    if (!nom || !email) {
      showMessage('Nom et email sont obligatoires', 'error');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(API_UPDATE_PROFILE, {
        id: user.id, // ✅ garanti
        nom,
        email,
        telephone,
      });

      if (response.data.success) {
        // ✅ setUser typé et sûr
        setUser({
          id: user.id,
          nom,
          email,
          telephone,
          role: user.role,
        });

        showMessage('Profil mis à jour avec succès', 'success');
      } else {
        showMessage(
          response.data.message || 'Impossible de mettre à jour',
          'error'
        );
      }
    } catch (error) {
      console.log(error);
      showMessage('Problème de connexion au serveur', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {message ? (
        <View
          style={[
            styles.message,
            messageType === 'success'
              ? styles.messageSuccess
              : styles.messageError,
          ]}
        >
          <Text style={styles.messageText}>{message}</Text>
        </View>
      ) : null}

      <Text style={styles.title}>Mon Profil</Text>

      <TextInput
        style={styles.input}
        placeholder="Nom complet"
        value={nom}
        onChangeText={setNom}
      />

      <TextInput
        style={styles.input}
        placeholder="Email professionnel"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Téléphone"
        value={telephone}
        onChangeText={setTelephone}
        keyboardType="phone-pad"
      />

      <Pressable
        onPress={handleUpdate}
        style={[styles.button, loading && { opacity: 0.7 }]}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Mettre à jour</Text>
        )}
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
    color: '#000',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    fontSize: 15,
  },
  button: {
    backgroundColor: '#5A2D0C',
    borderRadius: 25,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  message: {
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  messageSuccess: {
    backgroundColor: '#D4EDDA',
    borderColor: '#28A745',
    borderWidth: 1,
  },
  messageError: {
    backgroundColor: '#F8D7DA',
    borderColor: '#DC3545',
    borderWidth: 1,
  },
  messageText: {
    color: '#000',
    textAlign: 'center',
    fontWeight: '600',
  },
});
