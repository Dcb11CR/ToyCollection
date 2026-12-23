import { useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Spacing } from '@/constants/theme';

/**
 * Pantalla de escaneo de ToyCollection.
 *
 * Será el punto de entrada para verificar códigos de barras
 * y agregar nuevos carros a la colección.
 */
export default function ScannerScreen() {
  // Permite navegar hacia la pantalla de Ajustes.
  const router = useRouter();

  // Detecta el tema configurado en el dispositivo.
  const colorScheme = useColorScheme();

  // Obtiene los colores correspondientes al tema.
  const colors = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: colors.background },
      ]}
    >
      <View style={styles.container}>
        {/* Encabezado de la pantalla */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <Text style={[styles.eyebrow, { color: colors.textSecondary }]}>
              IDENTIFICACIÓN DE MODELOS
            </Text>

            {/* Acceso directo a la pantalla de Ajustes */}
            <Pressable
              onPress={() => router.push('/settings')}
              style={({ pressed }) => [
                styles.settingsButton,
                pressed && styles.pressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Abrir ajustes"
            >
              <SymbolView
                name={{
                  ios: 'gearshape.fill',
                  android: 'settings',
                  web: 'settings',
                }}
                tintColor={colors.textAccent}
                size={27}
              />
            </Pressable>
          </View>

          <Text style={[styles.title, { color: colors.text }]}>
            Escanear
          </Text>

          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Escanea el código de barras de un carro para consultar o agregar
            modelos a tu colección.
          </Text>
        </View>

        {/* Espacio reservado para la futura cámara */}
        <View
          style={[
            styles.scannerCard,
            { backgroundColor: colors.backgroundElement },
          ]}
        >
          <Text style={[styles.cardTitle, { color: colors.text }]}>
            Lector de códigos de barras
          </Text>

          <Text style={[styles.cardDescription, { color: colors.textSecondary }]}>
            Próximamente podrás utilizar la cámara para identificar tus carros.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

/**
 * Estilos propios de la pantalla de escaneo.
 */
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.five,
  },
  header: {
    gap: Spacing.two,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingsButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
  },
  scannerCard: {
    marginTop: Spacing.five,
    padding: Spacing.four,
    borderRadius: 16,
    gap: Spacing.two,
  },
  cardTitle: {
    fontSize: 19,
    fontWeight: '600',
  },
  cardDescription: {
    fontSize: 14,
    lineHeight: 22,
  },
});