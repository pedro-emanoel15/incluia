import { LinearGradient } from 'expo-linear-gradient';
import { Link, useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';

export default function Cadastro() {
    const router = useRouter(); 

    return (
        <LinearGradient colors={['#051352', '#020721']} style={{ flex: 1 }}>
            {/* Botão de Retorno */}
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                <Image 
                    source={require('../assets/images/logo-button-return.png')} 
                    style={styles.backButtonImage} 
                />
            </TouchableOpacity>

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.title}>Criar Conta</Text>

                <TextInput 
                    style={styles.input} 
                    placeholder="Nome Completo" 
                    placeholderTextColor="rgba(255,255,255,0.5)" 
                />
                <TextInput 
                    style={styles.input} 
                    placeholder="E-mail" 
                    placeholderTextColor="rgba(255,255,255,0.5)" 
                    keyboardType="email-address"
                />
                <TextInput 
                    style={styles.input} 
                    placeholder="Senha" 
                    placeholderTextColor="rgba(255,255,255,0.5)" 
                    secureTextEntry 
                />

                <TouchableOpacity 
                    style={styles.btnPrimary} 
                    onPress={() => router.replace('/(tabs)/dashboard')}
                >
                    <Text style={styles.btnText}>Cadastrar</Text>
                </TouchableOpacity>

                <Link href="/login" asChild>
                    <TouchableOpacity style={styles.footer}>
                        <Text style={styles.footerText}>
                            Já possui conta? <Text style={styles.link}>Entrar</Text>
                        </Text>
                    </TouchableOpacity>
                </Link>
            </ScrollView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    backButton: {
        position: 'absolute',
        top: 50,
        left: 20,
        zIndex: 10,
    },
    backButtonImage: {
        width: 45,
        height: 45,
        resizeMode: 'contain',
    },
    content: { flexGrow: 1, padding: 30, justifyContent: 'center', paddingTop: 100 },
    title: { fontSize: 40, fontWeight: 'bold', color: '#FFF', marginBottom: 40 },
    input: { 
        borderBottomWidth: 1.5, 
        borderBottomColor: 'rgba(255,255,255,0.3)', 
        color: '#FFF', 
        paddingVertical: 15, 
        fontSize: 16, 
        marginBottom: 20 
    },
    btnPrimary: { 
        backgroundColor: '#00A3FF', 
        padding: 18, 
        borderRadius: 30, 
        alignItems: 'center', 
        marginTop: 20 
    },
    btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 18 },
    footer: { marginTop: 30, alignItems: 'center' },
    footerText: { color: '#FFF', opacity: 0.8 },
    link: { color: '#00A3FF', fontWeight: 'bold' }
});