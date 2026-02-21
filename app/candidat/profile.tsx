import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/context/AuthContext';
import { router } from 'expo-router';

export default function ProfilCandidatScreen() {
  const { user } = useAuth();

  const nom = user?.nom ?? 'Dior Jules Tsiavinolo';
  const ville = user?.ville ?? 'Paris (75)';
  const initials = nom
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const completion = user?.completion ?? 92;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>

        <View>
          <Text style={styles.name}>{nom}</Text>
          <Text style={styles.location}>{ville}</Text>
        </View>
      </View>

      {/* INFO */}
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          Indiquez votre <Text style={{ fontWeight: '700' }}>situation</Text> actuelle pour vous démarquer auprès des recruteurs.
        </Text>
      </View>

      {/* PROGRESSION */}
      <View style={styles.progressRow}>
        <Text style={styles.progressText}>{completion}%</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${completion}%` }]} />
        </View>
      </View>

      {/* CARTES */}
      <View style={styles.grid}>
        <ProfileCard
          icon="search-outline"
          title="Ma recherche"
          subtitle="Améliorer mes recommandations"
          done
        />
        <ProfileCard
          icon="location-outline"
          title="Ma situation"
          subtitle="Augmenter ma visibilité"
          warning
        />
        <ProfileCard
          icon="document-text-outline"
          title="Mes dossiers"
          subtitle="Ajouter mon CV & LM"
          done
         onPress={() => router.push('/candidat/dossiers')}

        />
        <ProfileCard
          icon="person-outline"
          title="Mes infos"
          subtitle="Saisir mes coordonnées"
          done
        />
      </View>

      {/* MENU */}
      <MenuItem icon="notifications-outline" label="Mes alertes" badge="1" />
      <MenuItem icon="heart-outline" label="Mes favoris" />
      <MenuItem icon="settings-outline" label="Paramètres" />

    </ScrollView>
  );
}

/* ================= COMPONENTS ================= */

const ProfileCard = ({ icon, title, subtitle, done, warning }: any) => (
  <TouchableOpacity style={styles.card}>
    <Ionicons name={icon} size={22} color="#000" />
    <Text style={styles.cardTitle}>{title}</Text>
    <Text style={styles.cardSubtitle}>{subtitle}</Text>

    {done && (
      <Ionicons name="checkmark-circle" size={20} color="#2ECC71" style={styles.statusIcon} />
    )}
    {warning && (
      <Ionicons name="alert-circle" size={20} color="#000" style={styles.statusIcon} />
    )}
  </TouchableOpacity>
);

const MenuItem = ({ icon, label, badge }: any) => (
  <TouchableOpacity style={styles.menuItem}>
    <View style={styles.menuLeft}>
      <Ionicons name={icon} size={22} color="#000" />
      <Text style={styles.menuText}>{label}</Text>
    </View>

    <View style={styles.menuRight}>
      {badge && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      )}
      <Ionicons name="chevron-forward" size={18} color="#999" />
    </View>
  </TouchableOpacity>
);

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 20,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F3E2D4',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  avatarText: {
    fontWeight: '700',
    color: '#A96B2A',
  },

  name: {
    fontSize: 16,
    fontWeight: '700',
  },

  location: {
    fontSize: 13,
    color: '#666',
  },

  infoBox: {
    backgroundColor: '#F4F4F4',
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
  },

  infoText: {
    fontSize: 13,
    color: '#333',
  },

  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  progressText: {
    fontWeight: '700',
    marginRight: 10,
  },

  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#2ECC71',
    borderRadius: 3,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  card: {
    width: '48%',
    backgroundColor: '#FFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#EEE',
    position: 'relative',
  },

  cardTitle: {
    fontWeight: '700',
    marginTop: 10,
  },

  cardSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },

  statusIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
  },

  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },

  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  menuText: {
    fontSize: 15,
  },

  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  badge: {
    backgroundColor: '#000',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },

  badgeText: {
    color: '#FFF',
    fontSize: 12,
  },
});
