import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* index é a sua Home azul com a logo */}
      <Stack.Screen name="index" /> 
      
      {/* login e cadastro agora seguem o estilo do style.css */}
      <Stack.Screen name="login" />
      <Stack.Screen name="cadastro" />

      {/* A pasta (tabs) só será acessada após o login */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}