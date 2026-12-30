import { useFonts } from 'expo-font';
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider as NavigationThemeProvider,
  Stack,
} from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

import { AutourOne_400Regular } from '@expo-google-fonts/autour-one';

import {
  Rubik_400Regular,
  Rubik_500Medium,
  Rubik_600SemiBold,
  Rubik_700Bold,
} from '@expo-google-fonts/rubik';

import {
  ThemeProvider as AppThemeProvider,
  useAppTheme,
} from '@/contexts/theme-context';

import { getDatabase } from '@/database/database';

// Mantiene visible el splash nativo mientras se prepara la aplicación.
SplashScreen.preventAutoHideAsync();

// Duración de la pantalla de inicio.
const SPLASH_DURATION = 3500;

/**
 * Configuración principal de navegación de ToyCollection.
 *
 * Define el navegador general de la aplicación y permite
 * acceder tanto a las pestañas principales como a las
 * pantallas secundarias.
 */
function RootLayoutContent() {
  // Obtiene el tema seleccionado y su variante correspondiente.
  const { resolvedTheme } = useAppTheme();

  // Carga las tipografías utilizadas en toda la aplicación.
  const [fontsLoaded] = useFonts({
    AutourOne_400Regular,
    Rubik_400Regular,
    Rubik_500Medium,
    Rubik_600SemiBold,
    Rubik_700Bold,
  });

  // Inicializa la base de datos local.
  useEffect(() => {
    getDatabase().catch((error) => {
      console.error('Error al inicializar SQLite:', error);
    });
  }, []);

  // Mantiene el splash nativo visible durante 3500 ms.
  useEffect(() => {
    if (!fontsLoaded) {
      return;
    }

    const timer = setTimeout(() => {
      SplashScreen.hideAsync();
    }, SPLASH_DURATION);

    return () => clearTimeout(timer);
  }, [fontsLoaded]);

  // Evita mostrar la interfaz antes de cargar las tipografías.
  if (!fontsLoaded) {
    return null;
  }

  return (
    <NavigationThemeProvider
      value={resolvedTheme === 'dark' ? DarkTheme : DefaultTheme}
    >
      {/* Navegación general de la aplicación */}
      <Stack screenOptions={{ headerShown: false }}>
        {/* Grupo que contiene las tres pestañas principales */}
        <Stack.Screen name="(tabs)" />

        {/* Pantalla para verificar modelos */}
        <Stack.Screen name="verify" />

        {/* Pantalla para agregar vehículos */}
        <Stack.Screen name="add-car" />
      </Stack>
    </NavigationThemeProvider>
  );
}

/**
 * Proveedor global del tema de la aplicación.
 */
export default function RootLayout() {
  return (
    <AppThemeProvider>
      <RootLayoutContent />
    </AppThemeProvider>
  );
}