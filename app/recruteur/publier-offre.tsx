import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, ScrollView, ActivityIndicator, TouchableOpacity } from 'react-native';
import axios from 'axios';
import { useAuth } from '../../src/context/AuthContext';
import { router } from 'expo-router';

export default function PublierOffre() {
  const { user } = useAuth(); // récupère l'id du recruteur connecté

  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [lieu, setLieu] = useState('');
  const [salaire, setSalaire] = useState('');
  const [entreprise, setEntreprise] = useState('');
  const [pays, setPays] = useState('');
  const [typeContrat, setTypeContrat] = useState(''); // ← nouveau

  const [pressed, setPressed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{text: string, type: 'error' | 'success'} | null>(null);

  const contrats = ['CDI', 'CDD', 'Alternance', 'Stage', 'Freelance'];

  const handleSubmit = async () => {
    if (!titre || !entreprise || !pays || !typeContrat) {
      setMessage({ text: 'Titre, entreprise, pays et type de contrat sont obligatoires', type: 'error' });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const response = await axios.post('https://talentmada.com/api/recruteur/publier-offre.php', {
        id_recruteur: user?.id,
        titre,
        description,
        lieu,
        salaire,
        entreprise,
        pays,
        type_contrat: typeContrat, // ← envoyé à l'API
      });

      if (response.data.success) {
        setMessage({ text: 'Offre publiée avec succès !', type: 'success' });
        // Reset du formulaire
        setTitre('');
        setDescription('');
        setLieu('');
        setSalaire('');
        setEntreprise('');
        setPays('');
        setTypeContrat('');
      } else {
        setMessage({ text: response.data.message || 'Erreur lors de la publication', type: 'error' });
      }
    } catch (error) {
      console.error(error);
      setMessage({ text: 'Impossible de contacter le serveur', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <TextInput style={styles.input} placeholder="Titre du poste" value={titre} onChangeText={setTitre} />
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline
      />
      <TextInput style={styles.input} placeholder="Lieu" value={lieu} onChangeText={setLieu} />
      <TextInput style={styles.input} placeholder="Salaire" value={salaire} onChangeText={setSalaire} />
      <TextInput style={styles.input} placeholder="Entreprise" value={entreprise} onChangeText={setEntreprise} />
      <TextInput style={styles.input} placeholder="Pays" value={pays} onChangeText={setPays} />

      {/* Sélecteur Type de Contrat */}
      <View style={styles.contractContainer}>
        {contrats.map((c) => (
          <TouchableOpacity
            key={c}
            style={[
              styles.contractButton,
              typeContrat === c && styles.contractButtonSelected,
            ]}
            onPress={() => setTypeContrat(c)}
          >
            <Text
              style={[
                styles.contractText,
                typeContrat === c && styles.contractTextSelected,
              ]}
            >
              {c}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {message && (
        <Text style={[styles.message, message.type === 'error' ? styles.errorText : styles.successText]}>
          {message.text}
        </Text>
      )}

      <Pressable
        onPress={handleSubmit}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={[styles.button, pressed && styles.buttonPressed]}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <Text style={[styles.buttonText, pressed && styles.buttonTextPressed]}>
            Publier l'offre
          </Text>
        )}
      </Pressable>
    </ScrollView>
  );
}

const NOIR = '#000';

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#FFF',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: NOIR,
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    fontSize: 15,
  },
  contractContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  contractButton: {
    borderWidth: 1,
    borderColor: NOIR,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginRight: 10,
    marginBottom: 10,
  },
  contractButtonSelected: {
    backgroundColor: NOIR,
  },
  contractText: {
    color: NOIR,
    fontWeight: 'bold',
  },
  contractTextSelected: {
    color: '#FFF',
  },
  button: {
    borderWidth: 2,
    borderColor: NOIR,
    borderRadius: 30,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonPressed: {
    backgroundColor: NOIR,
    borderColor: NOIR,
  },
  buttonText: {
    color: NOIR,
    fontWeight: 'bold',
    fontSize: 16,
  },
  buttonTextPressed: {
    color: '#FFF',
  },
  message: {
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: '600',
  },
  errorText: {
    color: 'red',
  },
  successText: {
    color: 'green',
  },
});
