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
 * Pantalla de escaneo de Coleccionador de Carros.
 *
 * Presenta las dos modalidades disponibles:
 * - Verificar si un modelo ya pertenece a la colección.
 * - Agregar un carro nuevo al inventario.
 *
 * Cada modalidad abre su propia pantalla.
 */
export default function ScannerScreen() {
  // Permite navegar entre las pantallas de la aplicación.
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
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Encabezado de la pantalla */}
        <View style={styles.header}>

          {/* Marca y acceso a Ajustes */}
          <View style={styles.headerTop}>
            <View style={styles.brand}>
              <Text
                style={[
                  styles.brandTitle,
                  { color: colors.text },
                ]}
              >
                Coleccionador de Carros
              </Text>

              <Text
                style={[
                  styles.brandSubtitle,
                  { color: colors.textAccent },
                ]}
              >
                IDENTIFICACIÓN DE MODELOS
              </Text>
            </View>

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
                size={27}
              />
            </Pressable>
          </View>

          {/* Título y descripción */}
          <View style={styles.heading}>
            <Text
              style={[
                styles.title,
                { color: colors.text },
              ]}
            >
              Escanear
            </Text>

            <Text
              style={[
                styles.subtitle,
                { color: colors.textSecondary },
              ]}
            >
              Selecciona qué deseas hacer con el código de barras
              de un carro.
            </Text>
          </View>
        </View>

        {/* Opciones de escaneo */}
        <View style={styles.options}>

          {/* Modalidad para verificar un modelo */}
          <Pressable
            onPress={() => router.push('/verify')}
            style={({ pressed }) => [
              styles.optionCard,
              {
                backgroundColor: colors.backgroundElement,
                borderColor: colors.iconSecondary,
              },
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Verificar si un carro ya pertenece a mi colección"
          >
            <View style={styles.optionContent}>

              {/* Identificador de la modalidad */}
              <View style={styles.optionHeading}>
                <SymbolView
                  name={{
                    ios: 'viewfinder',
                    android: 'qr_code_scanner',
                    web: 'qr_code_scanner',
                  }}
                  tintColor={colors.iconAccent}
                  size={32}
                />

                <View
                  style={[
                    styles.verticalDivider,
                    { backgroundColor: colors.iconSecondary },
                  ]}
                />

                <Text
                  style={[
                    styles.optionTitle,
                    { color: colors.textAccent },
                  ]}
                >
                  Verificar
                </Text>
              </View>

              {/* Descripción de la modalidad */}
              <Text
                style={[
                  styles.question,
                  { color: colors.text },
                ]}
              >
                ¿Ya tengo este carro?
              </Text>

              <Text
                style={[
                  styles.optionDescription,
                  { color: colors.textSecondary },
                ]}
              >
                Escanea el código para comprobar si el modelo ya
                está registrado en tu colección.
              </Text>

              {/* Indicador de consulta */}
              <View
                style={[
                  styles.actionLabel,
                  { borderColor: colors.iconAccent },
                ]}
              >
                <Text
                  style={[
                    styles.actionLabelText,
                    { color: colors.textAccent },
                  ]}
                >
                  Solo consulta
                </Text>
              </View>
            </View>

            {/* Ilustración de la modalidad Verificar */}
            <View style={styles.illustration}>
              <Image
                source={require('../../../assets/images/verificar.png')}
                style={styles.carImage}
                resizeMode="contain"
                accessibilityLabel="Automóvil deportivo para verificar"
              />
            </View>
          </Pressable>

          {/* Modalidad para agregar un carro */}
          <Pressable
            onPress={() => router.push('/add-car')}
            style={({ pressed }) => [
              styles.optionCard,
              {
                backgroundColor: colors.backgroundElement,
                borderColor: colors.iconSecondary,
              },
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Agregar un carro nuevo a mi colección"
          >
            <View style={styles.optionContent}>

              {/* Identificador de la modalidad */}
              <View style={styles.optionHeading}>
                <SymbolView
                  name={{
                    ios: 'car.fill',
                    android: 'directions_car',
                    web: 'directions_car',
                  }}
                  tintColor={colors.iconAccent}
                  size={32}
                />

                <View
                  style={[
                    styles.verticalDivider,
                    { backgroundColor: colors.iconSecondary },
                  ]}
                />

                <Text
                  style={[
                    styles.optionTitle,
                    { color: colors.textAccent },
                  ]}
                >
                  Agregar a mi colección
                </Text>
              </View>

              {/* Descripción de la modalidad */}
              <Text
                style={[
                  styles.question,
                  { color: colors.text },
                ]}
              >
                ¡Nuevo carro!
              </Text>

              <Text
                style={[
                  styles.optionDescription,
                  { color: colors.textSecondary },
                ]}
              >
                Escanea el código del carro que acabas de comprar
                para incorporarlo a tu inventario.
              </Text>

              {/* Indicador de registro */}
              <View
                style={[
                  styles.actionLabel,
                  { borderColor: colors.iconAccent },
                ]}
              >
                <Text
                  style={[
                    styles.actionLabelText,
                    { color: colors.textAccent },
                  ]}
                >
                  Registrar el carro
                </Text>
              </View>
            </View>

            {/* Ilustración de la modalidad Agregar */}
            <View style={styles.illustration}>
              <Image
                source={require('../../../assets/images/agregar.png')}
                style={styles.carImage}
                resizeMode="contain"
                accessibilityLabel="Automóvil deportivo con banderas de carreras"
              />
            </View>
          </Pressable>
        </View>
      </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  container: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.four,
    gap: Spacing.three,
  },
  header: {
    gap: Spacing.three,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.half,
  },
  brandTitle: {
    fontFamily: Fonts.display,
    fontSize: 19,
    textAlign: 'center',
  },
  brandSubtitle: {
    fontFamily: Fonts.bold,
    fontSize: 10,
    letterSpacing: 2,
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
  heading: {
    gap: Spacing.two,
  },
  title: {
    fontFamily: Fonts.display,
    fontSize: 34,
  },
  subtitle: {
    fontFamily: Fonts.regular,
    fontSize: 16,
    lineHeight: 24,
  },
  options: {
    gap: Spacing.three,
  },
  optionCard: {
    minHeight: 250,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 22,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  optionContent: {
    flex: 1,
    minWidth: 0,
    gap: Spacing.two,
  },
  optionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  verticalDivider: {
    width: 1,
    height: 42,
  },
  optionTitle: {
    flex: 1,
    flexShrink: 1,
    fontFamily: Fonts.bold,
    fontSize: 17,
  },
  question: {
    fontFamily: Fonts.bold,
    fontSize: 18,
  },
  optionDescription: {
    fontFamily: Fonts.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  actionLabel: {
    alignSelf: 'flex-start',
    borderWidth: 1.5,
    borderRadius: 22,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
  },
  actionLabelText: {
    fontFamily: Fonts.semiBold,
    fontSize: 14,
  },
  illustration: {
    width: 125,
    height: 125,
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  carImage: {
    width: '100%',
    height: '100%',
  },
});
