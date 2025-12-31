import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Home() {
  return (
    <LinearGradient colors={['#051352', '#020721']} style={styles.container}>
      <View style={styles.content}>
        <Image 
          source={require('../assets/images/logo-incluia.png')} 
          style={styles.logo} 
        />
        <Text style={styles.title}>Inclu.IA</Text>
        <Text style={styles.subtitle}>Inteligência para um futuro escolar inclusivo</Text>

        <View style={styles.buttonGroup}>
          <Link href="/login" asChild>
            <TouchableOpacity style={styles.btnPrimary}>
              <Text style={styles.btnText}>Entrar</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/cadastro" asChild>
            <TouchableOpacity style={styles.btnOutline}>
              <Text style={styles.btnTextOutline}>Cadastrar</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  logo: { width: 200, height: 200, resizeMode: 'contain', marginBottom: 25 },
  title: { fontSize: 56, fontWeight: '800', color: '#FFFFFF', marginBottom: 10, letterSpacing: -1 },
  subtitle: { fontSize: 18, color: 'rgba(255,255,255,0.8)', textAlign: 'center', marginBottom: 40, lineHeight: 24 },
  buttonGroup: { width: '100%', gap: 15 },
  btnPrimary: { backgroundColor: '#00A3FF', padding: 18, borderRadius: 30, alignItems: 'center', shadowColor: '#00A3FF', shadowOpacity: 0.3, shadowRadius: 15, elevation: 5 },
  btnOutline: { borderWidth: 2, borderColor: '#FFFFFF', padding: 18, borderRadius: 30, alignItems: 'center' },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  btnTextOutline: { color: '#FFF', fontWeight: 'bold', fontSize: 16 }
});