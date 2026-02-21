import React, { useState, useContext } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Image,
  Pressable,
} from 'react-native';
import axios from 'axios';
import { router } from 'expo-router';
import { useAuth } from '../../src/context/AuthContext';

export default function RegisterScreen() {
  const { login } = useAuth();

  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pressed, setPressed] = useState(false);

  const handleRegister = async () => {
    if (!nom || !email || !password) {
      Alert.alert('Erreur', 'Tous les champs sont obligatoires');
      return;
    }

    try {
      const response = await axios.post(
        'https://talentmada.com/api/register.php',
        {
          nom,
          email,
          motdepasse: password,
        }
      );

      if (response.data.success && response.data.user) {
        // 🔐 invité le candidat a se connecter 
        Alert.alert(
          'Succès',
          'Inscription réussie ! Vous pouvez maintenant vous connecter.',
          [
            {
              text: 'OK',
              onPress: () => router.replace('/(auth)/login'),
            },
          ]
        );

      } else {
        Alert.alert('Erreur', response.data.message || 'Inscription échouée');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Erreur', 'Impossible de contacter le serveur');
    }
  };

  return (
    <View style={styles.container}>
      {/* LOGO CLIQUABLE */}
      <TouchableOpacity
        onPress={() => router.push('/')}
        activeOpacity={0.7}
      >
        <Image
          source={require('../../assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </TouchableOpacity>
      <Text style={styles.title}>Créer un compte</Text>

      {/* INPUTS */}
      <TextInput
        style={styles.input}
        placeholder="Nom complet"
        value={nom}
        onChangeText={setNom}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Mot de passe"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {/* BOUTON */}
      <Pressable
        onPress={handleRegister}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={[
          styles.button,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text
          style={[
            styles.buttonText,
            pressed && styles.buttonTextPressed,
          ]}
        >
          S'inscrire
        </Text>
      </Pressable>

      {/* LOGIN LINK */}
      <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
        <Text style={styles.loginText}>
          Déjà inscrit ? Se connecter
        </Text>
      </TouchableOpacity>
    </View>
  );
}

/* ================= STYLES ================= */

const MARRON = '#5A2D0C';

const styles = StyleSheet.create({
errorText: {
  color: 'red',
  textAlign: 'center',
  marginBottom: 15,
  fontSize: 14,
  fontWeight: '600',
},

    container: {
    flex: 1,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },

  logo: {
    width: 140,
    height: 80,
    alignSelf: 'center',
    marginBottom: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginBottom: 25,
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
    borderWidth: 2,
    borderColor: MARRON,
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 40,
    alignSelf: 'center',
    marginTop: 10,
  },

  buttonPressed: {
    backgroundColor: '#000',
    borderColor: '#000',
  },

  buttonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },

  buttonTextPressed: {
    color: '#FFF',
  },

  loginText: {
    textAlign: 'center',
    marginTop: 20,
    color: MARRON,
    fontWeight: '600',
  },
});
