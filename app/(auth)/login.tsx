import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  Image,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import axios from 'axios';
import { useAuth } from '../../src/context/AuthContext';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen() {
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pressed, setPressed] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    try {
      const response = await axios.post(
        'https://talentmada.com/api/login.php',
        { email, motdepasse: password }
      );

      if (response.data.success && response.data.user) {
        const userData = {
          id: response.data.user.id,
          nom: response.data.user.nom,
          email: response.data.user.email,
          role: response.data.user.role, // admin / recruteur / candidat
        };

        // 🔹 Stockage local pour auto-login
        await AsyncStorage.setItem('@user', JSON.stringify(userData));

        login(userData);
      } else {
        Alert.alert(
          'Erreur',
          response.data.message || 'Email ou mot de passe incorrect'
        );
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

      <Text style={styles.title}>Connexion</Text>

      {/* INPUT EMAIL */}
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {/* INPUT PASSWORD */}
      <TextInput
        style={styles.input}
        placeholder="Mot de passe"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* BOUTON */}
      <Pressable
        onPress={handleLogin}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={[styles.button, pressed && styles.buttonPressed]}
      >
        <Text style={[styles.buttonText, pressed && styles.buttonTextPressed]}>
          Se connecter
        </Text>
      </Pressable>

      {/* REGISTER LINK */}
      <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
        <Text style={styles.registerText}>
          Pas encore inscrit ? Créer un compte
        </Text>
      </TouchableOpacity>
    </View>
  );
}

/* ================= STYLES ================= */

const MARRON = '#5A2D0C';

const styles = StyleSheet.create({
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

  registerText: {
    textAlign: 'center',
    marginTop: 20,
    color: MARRON,
    fontWeight: '600',
  },
});
