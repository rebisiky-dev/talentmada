import { Tabs } from 'expo-router';
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { HapticTab } from '../../components/haptic-tab';
import { Colors } from '../../constants/theme';
import { useColorScheme } from '../../hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';

export default function RecruteurTabs() {
  const colorScheme = useColorScheme();

  // Composant pour le header avec logo + titre
  const HeaderTitle = ({ title }: { title: string }) => (
    <View style={styles.headerTitleContainer}>
      <Image
        source={require('../../assets/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={styles.headerText}>{title}</Text>
    </View>
  );

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: '#FFF' },
        headerTintColor: '#0A2A52',

        /* On remplace le titre par le composant logo + texte */
        headerTitle: (props) => <HeaderTitle title={props.children as string} />,

        headerTitleStyle: {
          fontWeight: 'bold',
        },

        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        tabBarInactiveTintColor: Colors[colorScheme ?? 'light'].tabIconDefault,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color }) => <Ionicons name="home-outline" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Tableau de bord',
          tabBarIcon: ({ color }) => <Ionicons name="home" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color }) => <Ionicons name="business" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="publier-offre"
        options={{
          title: 'Créer une offre',
          tabBarIcon: ({ color }) => <Ionicons name="add-circle-outline" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="mes-offres"
        options={{
          title: 'Mes Offres',
          tabBarIcon: ({ color }) => <Ionicons name="cloud-upload-outline" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="candidatures"
        options={{
          title: 'Candidatures',
          tabBarIcon: ({ color }) => <Ionicons name="people" size={28} color={color} />,
        }}
      />
         <Tabs.Screen
              name="suite-creation-compte"
              options={{
                title:'Compléter votre profil',
                href: null,
              }}
            />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 30,
    height: 30,
    marginRight: 8,
  },
  headerText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 18,
  },
});
