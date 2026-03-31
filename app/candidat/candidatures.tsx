import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/context/AuthContext';

const API_CANDIDATURES = 'https://talentmada.com/api/candidatures/candidatures.php';

export default function CandidaturesScreen() {
  const { user } = useAuth();
  const [candidatures, setCandidatures] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      fetchCandidatures();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchCandidatures = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API_CANDIDATURES}?id_candidat=${user.id}`);
      const data = await response.json();

      if (data.success) {
        setCandidatures(Array.isArray(data.candidatures) ? data.candidatures : []);
      } else {
        console.warn('Erreur API:', data.message);
        setCandidatures([]);
      }
    } catch (error) {
      console.error('Erreur chargement candidatures', error);
      setCandidatures([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDateFR = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  const getStatusStyle = (statut: string) => {
    const value = (statut || '').toLowerCase();

    if (value.includes('accept')) {
      return {
        bg: '#DCFCE7',
        color: '#166534',
        icon: 'checkmark-circle-outline' as const,
      };
    }

    if (value.includes('refus')) {
      return {
        bg: '#FEE2E2',
        color: '#991B1B',
        icon: 'close-circle-outline' as const,
      };
    }

    if (value.includes('attente') || value.includes('cours') || value.includes('analyse')) {
      return {
        bg: '#FEF3C7',
        color: '#92400E',
        icon: 'time-outline' as const,
      };
    }

    return {
      bg: '#DBEAFE',
      color: '#1D4ED8',
      icon: 'information-circle-outline' as const,
    };
  };

  const renderItem = ({ item }: any) => {
    const statusStyle = getStatusStyle(item.statut);

    return (
      <TouchableOpacity activeOpacity={0.92} style={styles.card}>
        <View style={styles.cardTop}>
          <View style={styles.jobIconWrap}>
            <Ionicons name="briefcase-outline" size={18} color="#0F172A" />
          </View>

          <View style={styles.cardTopText}>
            <Text style={styles.job} numberOfLines={2}>
              {item.titre}
            </Text>
            <Text style={styles.company} numberOfLines={1}>
              {item.entreprise}
            </Text>
          </View>
        </View>

        <View style={styles.metaWrap}>
          <View style={styles.metaPill}>
            <Ionicons name="location-outline" size={14} color="#334155" />
            <Text style={styles.metaText}>
              {item.lieu}
              {item.pays ? `, ${item.pays}` : ''}
            </Text>
          </View>

          {!!item.salaire && (
            <View style={styles.metaPill}>
              <Ionicons name="cash-outline" size={14} color="#334155" />
              <Text style={styles.metaText}>{item.salaire}</Text>
            </View>
          )}
        </View>

        <View style={styles.cardFooter}>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: statusStyle.bg },
            ]}
          >
            <Ionicons name={statusStyle.icon} size={14} color={statusStyle.color} />
            <Text style={[styles.statusText, { color: statusStyle.color }]}>
              {item.statut || 'Statut inconnu'}
            </Text>
          </View>

          <View style={styles.dateWrap}>
            <Ionicons name="calendar-outline" size={14} color="#64748B" />
            <Text style={styles.date}>
              {item.date_candidature ? formatDateFR(item.date_candidature) : ''}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.stateContainer}>
          <ActivityIndicator size="large" color="#111827" />
          <Text style={styles.stateText}>Chargement des candidatures...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Ionicons name="document-text-outline" size={22} color="#0F172A" />
          </View>
          <Text style={styles.title}>Mes candidatures</Text>
          <Text style={styles.subtitle}>
            Suivez l’état de vos candidatures en cours.
          </Text>
        </View>

        <FlatList
          data={candidatures}
          keyExtractor={(item, index) => String(item.id ?? index)}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <View style={styles.emptyIconWrap}>
                <Ionicons name="folder-open-outline" size={28} color="#64748B" />
              </View>
              <Text style={styles.emptyTitle}>Aucune candidature</Text>
              <Text style={styles.emptySubtitle}>
                Vous n’avez encore envoyé aucune candidature.
              </Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
      paddingBottom: Platform.OS === 'ios' ? 120 : 110,

  },
  hero: {
    marginBottom: 18,
  },
  heroIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.4,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: '#64748B',
  },
  listContent: {
    paddingBottom: Platform.OS === 'ios' ? 120 : 110,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOpacity: 0.04,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  jobIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  cardTopText: {
    flex: 1,
  },
  job: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 22,
    marginBottom: 4,
  },
  company: {
    fontSize: 14,
    color: '#475569',
    fontWeight: '600',
  },
  metaWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 14,
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  metaText: {
    fontSize: 12,
    color: '#334155',
    fontWeight: '600',
    marginLeft: 6,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    maxWidth: '60%',
  },
  statusText: {
    marginLeft: 6,
    fontSize: 12,
    fontWeight: '800',
  },
  dateWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  date: {
    marginLeft: 6,
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  stateContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  stateText: {
    marginTop: 12,
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  emptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 36,
    paddingHorizontal: 20,
  },
  emptyIconWrap: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: '#64748B',
    textAlign: 'center',
  },
});