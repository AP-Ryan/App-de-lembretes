// app/index.tsx
import { StatusBar } from 'expo-status-bar';
import React, { useCallback } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// 1. Importe o useFonts
import { useFonts } from 'expo-font';

// 2. Importe o Splash Screen
import * as SplashScreen from 'expo-splash-screen';

// Importação dos Provedores de Contexto
import { MedicationProvider } from '../src/contexts/MedicationContext';
import { UserProvider } from '../src/contexts/UserContext';

// Importação do Navegador principal
import AppNavigator from '../src/navigation/AppNavigator';

// 3. Mantenha a tela de splash nativa visível
SplashScreen.preventAutoHideAsync();

export default function App() {
// Carregando as fontes
  const [fontsLoaded, fontError] = useFonts({
    'Urbanist-Light': require('../src/assets/fonts/Urbanist-Light.ttf'),
    'Urbanist-Regular': require('../src/assets/fonts/Urbanist-Regular.ttf'),
    'Urbanist-Regular-Italic': require('../src/assets/fonts/Urbanist-MediumItalic.ttf'),
    'Urbanist-Bold': require('../src/assets/fonts/Urbanist-Bold.ttf'),
  });

// 5. Crie uma função para esconder o splash screen
  //    Ela será chamada quando o layout da view principal for montado
  const onLayoutRootView = useCallback(async () => {
    // Esconda o splash screen APENAS se as fontes estiverem carregadas
    if (fontsLoaded || fontError) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  // 6. Se as fontes ainda não carregaram, não renderize nada (null)
  //    Isso mantém o splash screen (do passo 3) visível.
  if (!fontsLoaded && !fontError) {
    return null; 
  }

  // 7. Se as fontes carregaram, renderize o app
  return (
    <SafeAreaProvider onLayout={onLayoutRootView}>
        <UserProvider>
          <MedicationProvider>
            <AppNavigator />
            <StatusBar style="auto" />
          </MedicationProvider>
        </UserProvider>
    </SafeAreaProvider>
  );
}