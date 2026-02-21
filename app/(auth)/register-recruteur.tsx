import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  Pressable,
} from 'react-native';
import axios from 'axios';
import { router } from 'expo-router';

type MessageType = {
  type: 'success' | 'error';
  text: string;
} | null;

export default function RegisterRecruteurScreen() {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [telephone, setTelephone] = useState('');
  const [password, setPassword] = useState('');
  const [pressed, setPressed] = useState(false);
  const [message, setMessage] = useState<MessageType>(null);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setMessage(null);

    if (!nom || !email || !password) {
      setMessage({
        type: 'error',
        text: 'Tous les champs obligatoires doivent être remplis',
      });
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        'https://talentmada.com/api/register-recruteur.php',
        {
          nom,
          email,
          telephone,
          motdepasse: password,
        }
      );

      if (response.data.success) {
        setMessage({
          type: 'success',
          text: 'Compte recruteur créé avec succès. Redirection vers la connexion...',
        });

        setTimeout(() => {
          router.replace('/(auth)/login');
        }, 1500);
      } else {
        setMessage({
          type: 'error',
          text: response.data.message || 'Inscription échouée',
        });
      }
    } catch (error) {
      console.error(error);
      setMessage({
        type: 'error',
        text: 'Impossible de contacter le serveur',
      });
    } finally {
      setLoading(false);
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

      <Text style={styles.title}>Recruteur </Text>
      <Text style={styles.title}>Créer un compte </Text>

      {/* MESSAGE */}
      {message && (
        <Text
          style={[
            styles.message,
            message.type === 'success' ? styles.success : styles.error,
          ]}
        >
          {message.text}
        </Text>
      )}

      {/* NOM ENTREPRISE */}
      <TextInput
        style={styles.input}
        placeholder="Nom de l’entreprise"
        value={nom}
        onChangeText={setNom}
      />

      {/* EMAIL */}
      <TextInput
        style={styles.input}
        placeholder="Email professionnel"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {/* TELEPHONE */}
      <TextInput
        style={styles.input}
        placeholder="Téléphone"
        value={telephone}
        onChangeText={setTelephone}
        keyboardType="phone-pad"
      />

      {/* PASSWORD */}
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
        disabled={loading}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={[
          styles.button,
          pressed && styles.buttonPressed,
          loading && { opacity: 0.6 },
        ]}
      >
        <Text
          style={[
            styles.buttonText,
            pressed && styles.buttonTextPressed,
          ]}
        >
          {loading ? 'Création...' : 'Créer mon compte'}
        </Text>
      </Pressable>

      {/* LOGIN */}
      <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
        <Text style={styles.loginText}>
          Déjà partenaire ? Se connecter
        </Text>
      </TouchableOpacity>
    </View>
  );
}

/* ================= STYLES ================= */

const NOIR = '#000';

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
    marginBottom: 15,
  },

  message: {
    padding: 10,
    borderRadius: 10,
    textAlign: 'center',
    marginBottom: 15,
    fontWeight: '600',
  },

  success: {
    backgroundColor: '#DFF5E3',
    color: '#1B7A3C',
  },

  error: {
    backgroundColor: '#FDE2E2',
    color: '#A40000',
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
    borderColor: NOIR,
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 40,
    alignSelf: 'center',
    marginTop: 10,
  },

  buttonPressed: {
    backgroundColor: NOIR,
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
    color: NOIR,
    fontWeight: '600',
  },
});
