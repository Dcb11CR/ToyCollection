import { useFonts } from 'expo-font';
import {
    DarkTheme,
    DefaultTheme,
    Stack,
    ThemeProvider,
} from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';

import { AutourOne_400Regular } from '@expo-google-fonts/autour-one';

import {
    Rubik_400Regular,
    Rubik_500Medium,
    Rubik_600SemiBold,
    Rubik_700Bold,
} from '@expo-google-fonts/rubik';

import { AnimatedSplashOverlay } from '@/components/animated-icon';

/**
 * Configuración principal de navegación de ToyCollection.
 *
 * Define el navegador general de la aplicación y permite
 * acceder tanto a las pestañas principales como a las
 * pantallas secundarias, como Ajustes.
 */
export default function RootLayout() {
  // Detecta si el dispositivo utiliza el tema claro u oscuro.
  const colorScheme = useColorScheme();

  // Carga las tipografías utilizadas en toda la aplicación.
  const [fontsLoaded] = useFonts({
    AutourOne_400Regular,
    Rubik_400Regular,
    Rubik_500Medium,
    Rubik_600SemiBold,
    Rubik_700Bold,
  });

  // Oculta la pantalla de inicio nativa cuando las fuentes estén disponibles.
  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  // Evita mostrar la interfaz antes de cargar las tipografías.
  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemeProvider
      value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}
    >
      {/* Navegación general de la aplicación */}
      <Stack screenOptions={{ headerShown: false }}>
        {/* Grupo que contiene las tres pestañas principales */}
        <Stack.Screen name="(tabs)" />

        {/* Pantalla secundaria de Ajustes */}
        <Stack.Screen name="settings" />
      </Stack>

      {/* Animación de entrada de la aplicación */}
      <AnimatedSplashOverlay />
    </ThemeProvider>
  );
}
