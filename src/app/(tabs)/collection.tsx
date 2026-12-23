import { useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Fonts, Spacing } from '@/constants/theme';
import { useAppTheme } from '@/contexts/theme-context';

/**
 * Pantalla de inventario de Coleccionador de Carros.
 *
 * Muestra el estado vacío de la colección mientras el usuario
 * todavía no ha registrado ningún carro.
 */
export default function CollectionScreen() {
  // Permite navegar hacia la pantalla de Ajustes.
  const router = useRouter();

  // Obtiene los colores del tema seleccionado en Ajustes.
  const { colors } = useAppTheme();

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: colors.background },
      ]}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Encabezado con el título y el acceso a Ajustes */}
          <View style={styles.header}>
            <View style={styles.headerTop}>
              <Text
                style={[
                  styles.title,
                  { color: colors.textAccent },
                ]}
              >
                Mi colección
              </Text>

              {/* Acceso directo a la pantalla de Ajustes */}
              <Pressable
                onPress={() => router.push('/settings')}
                style={({ pressed }) => [
                  styles.settingsButton,
                  {
                    backgroundColor: colors.backgroundElement,
                  },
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
                  size={30}
                />
              </Pressable>
            </View>

            <Text
              style={[
                styles.subtitle,
                { color: colors.textSecondary },
              ]}
            >
              Aquí encontrarás todos los carros que hayas
              registrado.
            </Text>
          </View>

          {/* Tarjeta que se muestra mientras la colección está vacía */}
          <View
            style={[
              styles.emptyCard,
              { backgroundColor: colors.backgroundElement },
            ]}
          >
            {/* Ilustración de las banderas y el automóvil */}
            <Image
              source={require('../../../assets/images/collection.png')}
              style={styles.collectionImage}
              resizeMode="contain"
              accessibilityLabel="Automóvil con banderas de carrera"
            />

            {/* Mensaje del estado vacío */}
            <Text
              style={[
                styles.cardTitle,
                { color: colors.textAccent },
              ]}
            >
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
      </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.five,
    paddingBottom: Spacing.four,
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
    fontFamily: Fonts.display,
    fontSize: 34,
  },
  settingsButton: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  subtitle: {
    fontFamily: Fonts.regular,
    fontSize: 16,
    lineHeight: 24,
  },
  emptyCard: {
    marginTop: Spacing.five,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: 24,
    alignItems: 'center',
    gap: Spacing.two,
  },
  collectionImage: {
    width: '100%',
    aspectRatio: 475 / 375,
    maxHeight: 280,
  },
  cardTitle: {
    fontFamily: Fonts.display,
    fontSize: 23,
    textAlign: 'center',
  },
  description: {
    fontFamily: Fonts.regular,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
});
