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
 * Pantalla de inventario.
 *
 * Aquí se mostrarán los carros registrados por el usuario,
 * junto con las opciones de búsqueda y filtrado que
 * implementaremos posteriormente.
 */
export default function CollectionScreen() {
  // Permite navegar hacia la pantalla de Ajustes.
  const router = useRouter();

  // Detecta el tema configurado en el dispositivo.
  const colorScheme = useColorScheme();

  // Selecciona la paleta de colores correspondiente.
  const colors = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: colors.background },
      ]}
    >
      <View style={styles.container}>
        {/* Encabezado con el título y el acceso a Ajustes */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <Text style={[styles.title, { color: colors.text }]}>
              Mi colección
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

          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Aquí encontrarás todos los carros que hayas registrado.
          </Text>
        </View>

        {/* Estado inicial cuando todavía no existen carros registrados */}
        <View
          style={[
            styles.emptyCard,
            { backgroundColor: colors.backgroundElement },
          ]}
        >
          <Text style={[styles.cardTitle, { color: colors.text }]}>
            Tu colección está vacía
          </Text>

          <Text
            style={[
              styles.description,
              { color: colors.textSecondary },
            ]}
          >
            Cuando agregues tus primeros carros, aparecerán aquí.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

/**
 * Estilos de la pantalla de colección.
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
  title: {
    fontSize: 30,
    fontWeight: '700',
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
  subtitle: {
    fontSize: 15,
    lineHeight: 23,
  },
  emptyCard: {
    marginTop: Spacing.five,
    padding: Spacing.four,
    borderRadius: 16,
    gap: Spacing.two,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
  },
});