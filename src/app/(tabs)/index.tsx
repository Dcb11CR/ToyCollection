import { useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import type { ComponentProps } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  Colors,
  Fonts,
  Spacing,
} from '@/constants/theme';

/**
 * Pantalla principal de ToyCollection.
 *
 * Presenta la identidad de la aplicación, una imagen destacada,
 * estadísticas y el estado actual de la colección.
 */
export default function HomeScreen() {
  const router = useRouter();

  // Detecta si el dispositivo utiliza el tema claro u oscuro.
  const colorScheme = useColorScheme();

  // Obtiene los colores correspondientes al tema activo.
  const colors = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: colors.background },
      ]}
    >
      {/* Contenedor principal sin desplazamiento */}
      <View style={styles.container}>

        {/* Encabezado e identidad de la aplicación */}
        <View style={styles.topBar}>
          <Text style={[styles.brand, { color: colors.text }]}>
            Coleccionador de Carros
          </Text>

          {/* Acceso funcional a Ajustes */}
          <Pressable
            style={[
              styles.settingsButton,
              { backgroundColor: colors.backgroundElement },
            ]}
            onPress={() => router.push('/settings')}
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

        {/* Presentación de la colección */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.textAccent }]}>
            Mi Colección
          </Text>

          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Tu espacio para organizar, explorar y hacer crecer tu colección.
          </Text>
        </View>

        {/* Imagen principal de ToyCollection */}
        <View style={styles.heroCard}>
          <Image
            source={require('../../../assets/images/home-car.png')}
            style={styles.heroImage}
            resizeMode="contain"
          />

          {/* Identificador visual de la aplicación */}
          <Text style={styles.heroCaption}>
            Coleccionador de Carros
          </Text>
        </View>

        {/* Resumen estadístico de la colección */}
        <View style={styles.statisticsContainer}>
          <StatisticCard
            icon={{
              ios: 'car.fill',
              android: 'directions_car',
              web: 'directions_car',
            }}
            value="0"
            label="Carros"
            colors={colors}
          />

          <StatisticCard
            icon={{
              ios: 'square.3.layers.3d',
              android: 'layers',
              web: 'layers',
            }}
            value="0"
            label="Series"
            colors={colors}
          />

          <StatisticCard
            icon={{
              ios: 'tag.fill',
              android: 'sell',
              web: 'sell',
            }}
            value="0"
            label="Marcas"
            colors={colors}
          />
        </View>

        {/* Estado inicial de la colección */}
        <View
          style={[
            styles.emptyCard,
            { backgroundColor: colors.backgroundElement },
          ]}
        >
          {/* Decoración de bandera a cuadros */}
          <View style={styles.checkeredDecoration}>
            {Array.from({ length: 4 }, (_, row) => (
              <View key={row} style={styles.checkeredRow}>
                {Array.from({ length: 4 }, (_, column) => (
                  <View
                    key={column}
                    style={[
                      styles.checkeredSquare,
                      (row + column) % 2 === 0
                        ? { backgroundColor: colors.textSecondary }
                        : { backgroundColor: 'transparent' },
                    ]}
                  />
                ))}
              </View>
            ))}
          </View>

          {/* Línea decorativa naranja */}
          <View
            style={[
              styles.orangeDecoration,
              { backgroundColor: colors.textAccent },
            ]}
          />

          {/* Icono y detalles del automóvil */}
          <View style={styles.emptyIconContainer}>
            <View style={styles.speedLines}>
              <View
                style={[
                  styles.speedLine,
                  { backgroundColor: colors.textAccent },
                ]}
              />
              <View
                style={[
                  styles.speedLine,
                  styles.secondSpeedLine,
                  { backgroundColor: colors.textAccent },
                ]}
              />
            </View>

            <SymbolView
              name={{
                ios: 'car.side',
                android: 'directions_car',
                web: 'directions_car',
              }}
              tintColor={colors.text}
              size={76}
            />
          </View>

          {/* Separador vertical */}
          <View
            style={[
              styles.emptyDivider,
              { backgroundColor: colors.textAccent },
            ]}
          />

          {/* Información de la colección vacía */}
          <View style={styles.emptyTextContainer}>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              Tu colección está vacía
            </Text>

            <Text
              style={[
                styles.emptyDescription,
                { color: colors.textSecondary },
              ]}
            >
              Comienza agregando tu primer carro.
            </Text>
          </View>
        </View>

      </View>
    </SafeAreaView>
  );
}

/**
 * Propiedades de las tarjetas estadísticas.
 */
type StatisticCardProps = {
  icon: ComponentProps<typeof SymbolView>['name'];
  value: string;
  label: string;
  colors: typeof Colors.light | typeof Colors.dark;
};

/**
 * Tarjeta reutilizable para mostrar una estadística.
 */
function StatisticCard({
  icon,
  value,
  label,
  colors,
}: StatisticCardProps) {
  return (
    <View
      style={[
        styles.statisticCard,
        { backgroundColor: colors.backgroundElement },
      ]}
    >
      <SymbolView
        name={icon}
        tintColor={colors.textAccent}
        size={27}
      />

      <Text style={[styles.statisticValue, { color: colors.text }]}>
        {value}
      </Text>

      <Text style={[styles.statisticLabel, { color: colors.textSecondary }]}>
        {label}
      </Text>
    </View>
  );
}

/**
 * Estilos de la pantalla principal.
 *
 * Los colores, las tipografías y los espacios proceden
 * de la configuración centralizada de ToyCollection.
 */
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.two,
    justifyContent: 'space-between',
  },
  topBar: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  brand: {
    flex: 1,
    fontFamily: Fonts.medium,
    fontSize: 20,
  },
  settingsButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    gap: Spacing.one,
  },
  title: {
    fontFamily: Fonts.display,
    fontSize: 30,
    lineHeight: 42,
  },
  subtitle: {
    fontFamily: Fonts.regular,
    fontSize: 15,
    lineHeight: 23,
  },
  heroCard: {
    height: 160,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#171A21',
  },
  heroImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
  },
  heroCaption: {
    position: 'absolute',
    bottom: Spacing.two,
    right: Spacing.three,
    color: '#D7C5A5',
    fontFamily: Fonts.bold,
    fontSize: 10,
    letterSpacing: 2,
  },
  statisticsContainer: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  statisticCard: {
    flex: 1,
    minHeight: 105,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.one,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one,
  },
  statisticValue: {
    fontFamily: Fonts.bold,
    fontSize: 27,
  },
  statisticLabel: {
    fontFamily: Fonts.regular,
    fontSize: 13,
  },
  emptyCard: {
    minHeight: 145,
    borderRadius: 20,
    padding: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    overflow: 'hidden',
  },
  checkeredDecoration: {
    position: 'absolute',
    right: -5,
    top: 5,
    opacity: 0.16,
    transform: [{ rotate: '-12deg' }],
  },
  checkeredRow: {
    flexDirection: 'row',
  },
  checkeredSquare: {
    width: 16,
    height: 16,
  },
  orangeDecoration: {
    position: 'absolute',
    width: 150,
    height: 5,
    bottom: 12,
    right: -18,
    borderRadius: 10,
    transform: [{ rotate: '-12deg' }],
  },
  emptyIconContainer: {
    width: 86,
    alignItems: 'center',
    justifyContent: 'center',
  },
  speedLines: {
    height: 22,
    width: 54,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 9,
  },
  speedLine: {
    width: 7,
    height: 22,
    borderRadius: 4,
    transform: [{ rotate: '25deg' }],
  },
  secondSpeedLine: {
    height: 15,
  },
  emptyDivider: {
    width: 2,
    height: 100,
    opacity: 0.55,
  },
  emptyTextContainer: {
    flex: 1,
    gap: Spacing.two,
  },
  emptyTitle: {
    fontFamily: Fonts.bold,
    fontSize: 19,
    lineHeight: 25,
  },
  emptyDescription: {
    fontFamily: Fonts.regular,
    fontSize: 14,
    lineHeight: 21,
  },
});
