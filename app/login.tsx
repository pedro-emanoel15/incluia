import { LinearGradient } from 'expo-linear-gradient';
import { Link, useRouter } from 'expo-router';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Login() {
  const router = useRouter();

  return (
    <LinearGradient colors={['#051352', '#020721']} style={styles.container}>
      {/* Botão de Retorno */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Image 
          source={require('../assets/images/logo-button-return.png')} 
          style={styles.backButtonImage} 
        />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>Bem-vindo!</Text>
        
        <TextInput style={styles.input} placeholder="E-mail" placeholderTextColor="rgba(255,255,255,0.5)" />
        <TextInput style={styles.input} placeholder="Senha" placeholderTextColor="rgba(255,255,255,0.5)" secureTextEntry />

        <TouchableOpacity style={styles.btnPrimary} onPress={() => router.replace('/(tabs)/dashboard')}>
          <Text style={styles.btnText}>Entrar</Text>
        </TouchableOpacity>

        <Link href="/cadastro" asChild>
          <TouchableOpacity style={styles.footer}>
            <Text style={styles.footerText}>Não tem conta? <Text style={styles.link}>Cadastre-se</Text></Text>
          </TouchableOpacity>
        </Link>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  backButton: {
    position: 'absolute',
    top: 50, // Ajustado para não ficar sob a barra de status do celular
    left: 20,
    zIndex: 10,
  },
  backButtonImage: {
    width: 45, // Tamanho elegante conforme seu design web
    height: 45,
    resizeMode: 'contain',
  },
  content: { flex: 1, padding: 30, justifyContent: 'center' },
  title: { fontSize: 40, fontWeight: 'bold', color: '#FFF', marginBottom: 40 },
  input: { borderBottomWidth: 1.5, borderBottomColor: 'rgba(255,255,255,0.3)', color: '#FFF', paddingVertical: 15, fontSize: 16, marginBottom: 25 },
  btnPrimary: { backgroundColor: '#00A3FF', padding: 18, borderRadius: 30, alignItems: 'center', marginTop: 20 },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 18 },
  footer: { marginTop: 30, alignItems: 'center' },
  footerText: { color: '#FFF', opacity: 0.8 },
  link: { color: '#00A3FF', fontWeight: 'bold' }
});