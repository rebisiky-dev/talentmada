// app/(admin)/_layout.tsx
import { Tabs } from 'expo-router';
import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { HapticTab } from '../../components/haptic-tab';
import { Colors } from '../../constants/theme';
import { useColorScheme } from '../../hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';

export default function AdminTabs() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: true,

        /* 🎨 Header Admin */
        headerStyle: {
          backgroundColor: '#0A2A52',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        /* Tabs */
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        tabBarInactiveTintColor: Colors[colorScheme ?? 'light'].tabIconDefault,
        tabBarButton: HapticTab,
      }}
    >
      {/* Dashboard admin */}
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color }) => (
            <Ionicons name="speedometer" size={26} color={color} />
          ),
        }}
      />

      {/* Utilisateurs */}
      <Tabs.Screen
        name="users"
        options={{
          title: 'Utilisateurs',
          tabBarIcon: ({ color }) => (
            <Ionicons name="people-outline" size={26} color={color} />
          ),
        }}
      />

      {/* Offres */}
      <Tabs.Screen
        name="offres"
        options={{
          title: 'Offres',
          tabBarIcon: ({ color }) => (
            <Ionicons name="briefcase-outline" size={26} color={color} />
          ),
        }}
      />

      {/* Candidatures */}
      <Tabs.Screen
        name="candidatures"
        options={{
          title: 'Candidatures',
          tabBarIcon: ({ color }) => (
            <Ionicons name="document-text-outline" size={26} color={color} />
          ),
        }}
      />

      {/* Paramètres */}
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Paramètres',
          tabBarIcon: ({ color }) => (
            <Ionicons name="settings-outline" size={26} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
