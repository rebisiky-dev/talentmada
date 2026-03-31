import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';

export default function ChoixProfilScreen() {
  const router = useRouter();

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <View style={styles.logoWrap}>
            <Image
              source={require('../../assets/logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.title}>Bienvenue sur Talent Mada</Text>
          <Text style={styles.subtitle}>
            Choisissez votre espace pour accéder aux offres, postuler ou recruter
            plus facilement.
          </Text>
        </View>

        <View style={styles.choiceSection}>
          <TouchableOpacity
            style={styles.choiceCard}
            activeOpacity={0.92}
            onPress={() => router.push('/(auth)/login')}
          >
            <View style={styles.cardHeader}>
              <View style={styles.iconWrap}>
                <MaterialIcons name="person-outline" size={30} color="#0F172A" />
              </View>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>Candidat</Text>
              </View>
            </View>

            <Text style={styles.choiceTitle}>Espace candidat</Text>
            <Text style={styles.choiceText}>
              Recherchez des offres, suivez vos candidatures et postulez en
              quelques clics.
            </Text>

            <TouchableOpacity
              style={styles.primaryButton}
              activeOpacity={0.9}
              onPress={() => router.push('/(auth)/login')}
            >
              <Ionicons name="log-in-outline" size={18} color="#FFFFFF" />
              <Text style={styles.primaryButtonText}>Se connecter</Text>
            </TouchableOpacity>

            <Text style={styles.linkText}>
              Vous êtes nouveau ?{' '}
              <Text
                style={styles.linkBold}
                onPress={() => router.push('/(auth)/register')}
              >
                Créer un compte
              </Text>
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.choiceCard}
            activeOpacity={0.92}
            onPress={() => router.push('/(auth)/register-recruteur')}
          >
            <View style={styles.cardHeader}>
              <View style={styles.iconWrap}>
                <MaterialIcons name="apartment" size={30} color="#0F172A" />
              </View>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>Recruteur</Text>
              </View>
            </View>

            <Text style={styles.choiceTitle}>Espace recruteur</Text>
            <Text style={styles.choiceText}>
              Publiez vos offres, gérez vos recrutements et trouvez les bons
              talents rapidement.
            </Text>

            <TouchableOpacity
              style={styles.primaryButton}
              activeOpacity={0.9}
              onPress={() => router.push('/(auth)/register-recruteur')}
            >
              <Ionicons name="person-add-outline" size={18} color="#FFFFFF" />
              <Text style={styles.primaryButtonText}>Créer un compte</Text>
            </TouchableOpacity>

            <Text style={styles.linkText}>
              Vous avez déjà un compte ?{' '}
              <Text
                style={styles.linkBold}
                onPress={() => router.push('/(auth)/login')}
              >
                Se connecter
              </Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: Platform.OS === 'ios' ? 40 : 50,
    justifyContent: 'center',
  },

  hero: {
    alignItems: 'center',
    marginBottom: 28,
  },
  logoWrap: {
    width: 96,
    height: 96,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    shadowColor: '#0F172A',
    shadowOpacity: 0.04,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  logo: {
    width: 62,
    height: 62,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    color: '#64748B',
    textAlign: 'center',
    paddingHorizontal: 8,
  },

  choiceSection: {
    gap: 16,
  },
  choiceCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOpacity: 0.04,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  iconWrap: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    backgroundColor: '#E2E8F0',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#334155',
  },

  choiceTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
    letterSpacing: -0.3,
  },
  choiceText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 21,
    marginBottom: 16,
  },

  primaryButton: {
    height: 52,
    borderRadius: 16,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  linkText: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
  },
  linkBold: {
    fontWeight: '800',
    color: '#0F172A',
  },
});