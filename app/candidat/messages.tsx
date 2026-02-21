// app/candidat/messages.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useAuth } from '../../src/context/AuthContext';

type Message = {
  id: string;
  from: string; // recruteur
  subject: string;
  body: string;
  date: string;
};

export default function Messages() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔄 Simulation de récupération des messages
  useEffect(() => {
    // Simuler une requête API
    const fetchMessages = async () => {
      setLoading(true);
      // Dans une vraie app, fetch depuis API avec user.id
      const simulatedMessages: Message[] = [
        {
          id: '1',
          from: 'Recruteur ABC',
          subject: 'Votre candidature pour Développeur',
          body: 'Bonjour, nous avons examiné votre profil et souhaitons organiser un entretien.',
          date: '2026-02-09 10:30',
        },
        {
          id: '2',
          from: 'Recruteur XYZ',
          subject: 'Offre Marketing',
          body: 'Votre candidature a été retenue pour l’étape suivante.',
          date: '2026-02-08 15:20',
        },
      ];
      // Filtrer par user si nécessaire
      setMessages(simulatedMessages);
      setLoading(false);
    };

    fetchMessages();
  }, [user]);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Chargement des messages...</Text>
      </View>
    );
  }

  if (messages.length === 0) {
    return (
      <View style={styles.center}>
        <Text>Aucun message reçu pour le moment.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={messages}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ padding: 16 }}
      renderItem={({ item }) => (
        <View style={styles.messageCard}>
          <Text style={styles.from}>{item.from}</Text>
          <Text style={styles.subject}>{item.subject}</Text>
          <Text style={styles.body}>{item.body}</Text>
          <Text style={styles.date}>{item.date}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageCard: {
    backgroundColor: '#FFF',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  from: {
    fontWeight: '700',
    fontSize: 14,
    marginBottom: 4,
  },
  subject: {
    fontWeight: '600',
    fontSize: 13,
    marginBottom: 4,
  },
  body: {
    fontSize: 12,
    marginBottom: 8,
    color: '#333',
  },
  date: {
    fontSize: 11,
    color: '#999',
    textAlign: 'right',
  },
});
