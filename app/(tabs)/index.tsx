// app/index.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

export default function ChoixProfilScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* LOGO */}
      <Image
        source={require('../../assets/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Bienvenue sur Talent Mada</Text>

      {/* CHOIX PROFIL */}
      <View style={styles.choiceSection}>
        {/* CANDIDAT */}
        <TouchableOpacity
          style={[styles.choiceCard, styles.candidateCard]}
          onPress={() => router.push('/(auth)/login')}
        >
          <MaterialIcons name="person-outline" size={50} color="#fff" style={styles.choiceIcon} />
          <Text style={styles.choiceTitle}>Candidat</Text>
          <Text style={styles.choiceText}>Accédez aux offres et postulez facilement.</Text>
          <Text style={styles.choiceButton}>Se connecter</Text>
          
          <Text style={styles.linkText}>
            Vous êtes candidat ? <Text onPress={() => router.push('/(auth)/register')} style={styles.linkBold}>Créer un compte</Text>
          </Text>

        </TouchableOpacity>
        

        {/* RECRUTEUR */}
        <TouchableOpacity
          style={[styles.choiceCard, styles.recruiterCard]}
          onPress={() => router.push('/(auth)/register-recruteur')}
        >
          <MaterialIcons name="apartment" size={50} color="#fff" style={styles.choiceIcon} />
          <Text style={styles.choiceTitle}>Recruteur</Text>
          <Text style={styles.choiceText}>Publiez vos offres et recrutez vos talents.</Text>
          <Text style={styles.choiceButton}>Créer un compte</Text>
          <Text style={styles.linkText}>
            Vous êtes recruteur ? <Text  onPress={() => router.push('/(auth)/login')} style={styles.linkBold}>Se connecter</Text>
          </Text>

        </TouchableOpacity>
        

      </View>

    </ScrollView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },

  logo: { width: 100, height: 100, marginBottom: 20 },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0A2A52',
    marginBottom: 30,
    textAlign: 'center',
  },

  choiceSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },

  choiceCard: {
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },

  candidateCard: { backgroundColor: '#141210' },
  recruiterCard: { backgroundColor: '#0A2A52' },

  choiceIcon: { marginBottom: 12 },
  choiceTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff', marginBottom: 4 },
  choiceText: { fontSize: 13, color: '#fff', textAlign: 'center', marginBottom: 10 },

  choiceButton: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },

  /* 🔗 LIENS */
  linksContainer: {
    marginTop: 30,
    alignItems: 'center',
  },

  linkText: {
    fontSize: 14,
    color: '#b5a5a5',
    marginVertical: 6,
  },

  linkBold: {
    color: '#486282',
    fontWeight: 'bold',
  },
});
