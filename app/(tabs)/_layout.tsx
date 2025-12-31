import { Ionicons } from '@expo/vector-icons'; // Biblioteca de ícones que já vem no Expo
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ 
      tabBarActiveTintColor: '#00A3FF', 
      headerStyle: { backgroundColor: '#051352' },
      headerTintColor: '#FFF' 
    }}>
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Início',
          tabBarIcon: ({ color }) => <Ionicons name="home" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="frequencia"
        options={{
          title: 'Frequência',
          tabBarIcon: ({ color }) => <Ionicons name="calendar" size={28} color={color} />,
        }}
      />
    </Tabs>
  );
}