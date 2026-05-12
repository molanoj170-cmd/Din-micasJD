import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';

const numbers = Array.from({ length: 100 }, (_, i) =>
  i.toString().padStart(2, '0')
);

const soldNumbers = ['03', '07', '15', '22', '44', '68', '99'];

export default function App() {
  const [screen, setScreen] = useState('login');

  const renderHeader = (title) => (
    <View style={styles.header}>
      <Text style={styles.logo}>Dinámicas J&D</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
  );

  const LoginScreen = () => (
    <SafeAreaView style={styles.container}>
      {renderHeader('Inicio de Sesión')}
      <View style={styles.card}>
        <TextInput placeholder="Correo electrónico" placeholderTextColor="#888" style={styles.input} />
        <TextInput placeholder="Contraseña" placeholderTextColor="#888" secureTextEntry style={styles.input} />
        <TouchableOpacity style={styles.primaryButton} onPress={() => setScreen('home')}>
          <Text style={styles.primaryButtonText}>Ingresar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );

  const HomeScreen = () => (
    <SafeAreaView style={styles.container}>
      {renderHeader('Sorteo de Hoy')}
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Premios</Text>
          <Text style={styles.bannerText}>Inicial: $15.000</Text>
          <Text style={styles.bannerText}>Centro: $15.000</Text>
          <Text style={styles.bannerText}>Final: $100.000</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );

  return screen === 'home' ? <HomeScreen /> : <LoginScreen />;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  header: { padding: 20, alignItems: 'center' },
  logo: { fontSize: 28, fontWeight: 'bold', color: '#FFD700', marginBottom: 6 },
  title: { fontSize: 18, color: '#FFFFFF', fontWeight: '600' },
  content: { padding: 16, paddingBottom: 40 },
  card: { margin: 16, padding: 20, borderRadius: 18, backgroundColor: '#1E1E1E' },
  input: {
    backgroundColor: '#2C2C2C', color: '#FFFFFF',
    padding: 14, borderRadius: 12, marginBottom: 12,
  },
  primaryButton: {
    backgroundColor: '#00C853', padding: 14,
    borderRadius: 12, alignItems: 'center', marginBottom: 12,
  },
  primaryButtonText: { color: '#FFFFFF', fontWeight: 'bold' },
  banner: { backgroundColor: '#1E1E1E', padding: 16, borderRadius: 18, marginBottom: 16 },
  bannerTitle: { color: '#FFD700', fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  bannerText: { color: '#FFFFFF', marginBottom: 4 },
});
