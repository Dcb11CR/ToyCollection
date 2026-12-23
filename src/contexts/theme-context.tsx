import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    createContext,
    PropsWithChildren,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from 'react';
import { useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';

/**
 * Preferencias disponibles para el tema de la aplicación.
 *
 * light: tema claro.
 * dark: tema oscuro.
 * system: utiliza la configuración del dispositivo.
 */
export type ThemePreference = 'light' | 'dark' | 'system';

/**
 * Tipo de tema que se aplica visualmente.
 */
export type ResolvedTheme = 'light' | 'dark';

/**
 * Tipo que admite los colores de ambos temas.
 */
type AppColors = (typeof Colors)[keyof typeof Colors];

/**
 * Estructura de los datos y funciones disponibles
 * mediante el contexto del tema.
 */
interface ThemeContextType {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  colors: AppColors;
  setPreference: (preference: ThemePreference) => void;
  isLoading: boolean;
}

const STORAGE_KEY = '@toycollection/theme';

/**
 * Contexto global de la apariencia de la aplicación.
 */
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * Proveedor global del tema.
 *
 * Administra la preferencia seleccionada, detecta el tema
 * del dispositivo y conserva la configuración localmente.
 */
export function ThemeProvider({ children }: PropsWithChildren) {
  const systemColorScheme = useColorScheme();

  const [preference, setPreferenceState] =
    useState<ThemePreference>('system');

  const [isLoading, setIsLoading] = useState(true);

  /**
   * Recupera la preferencia guardada en el dispositivo.
   */
  useEffect(() => {
    let isMounted = true;

    async function loadPreference() {
      try {
        const savedPreference = await AsyncStorage.getItem(STORAGE_KEY);

        if (
          isMounted &&
          (savedPreference === 'light' ||
            savedPreference === 'dark' ||
            savedPreference === 'system')
        ) {
          setPreferenceState(savedPreference);
        }
      } catch (error) {
        console.error('Error al cargar la preferencia del tema:', error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadPreference();

    return () => {
      isMounted = false;
    };
  }, []);

  /**
   * Actualiza la preferencia y la guarda localmente.
   */
  const setPreference = useCallback(
    (newPreference: ThemePreference) => {
      setPreferenceState(newPreference);

      AsyncStorage.setItem(STORAGE_KEY, newPreference).catch((error) => {
        console.error('Error al guardar la preferencia del tema:', error);
      });
    },
    [],
  );

  /**
   * Determina el tema que realmente se utilizará.
   *
   * Cuando la preferencia es system, sigue automáticamente
   * el tema configurado en el dispositivo.
   */
  const resolvedTheme: ResolvedTheme =
    preference === 'system'
      ? systemColorScheme === 'dark'
        ? 'dark'
        : 'light'
      : preference;

  /**
   * Construye los valores disponibles para las pantallas.
   */
  const value = useMemo<ThemeContextType>(
    () => ({
      preference,
      resolvedTheme,
      colors: Colors[resolvedTheme],
      setPreference,
      isLoading,
    }),
    [preference, resolvedTheme, setPreference, isLoading],
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Hook para consultar y modificar el tema desde cualquier pantalla.
 */
export function useAppTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      'useAppTheme debe utilizarse dentro de ThemeProvider.',
    );
  }

  return context;
}
