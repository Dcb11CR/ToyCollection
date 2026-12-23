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

const themeOptions = [
  {
    label: 'Claro',
    value: 'light',
    symbol: { android: 'light_mode' },
  },
  {
    label: 'Oscuro',
    value: 'dark',
    symbol: { android: 'dark_mode' },
  },
  {
    label: 'Automático',
    value: 'system',
    symbol: { android: 'brightness_auto' },
  },
] as const;

export default function SettingsScreen() {
  const { colors, preference, setPreference } = useAppTheme();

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
          {/* Encabezado de la aplicación */}
          <View style={styles.brandHeader}>
            <SymbolView
              name={{ android: 'directions_car' }}
              tintColor={colors.textAccent}
              size={32}
            />

            <Text
              style={[
                styles.brandTitle,
                { color: colors.textAccent },
              ]}
            >
              Coleccionador de Carros
            </Text>
          </View>

          <View
            style={[
              styles.divider,
              { backgroundColor: colors.iconSecondary },
            ]}
          />

          {/* Título de ajustes */}
          <View style={styles.sectionHeader}>
            <SymbolView
              name={{ android: 'settings' }}
              tintColor={colors.textAccent}
              size={27}
            />

            <Text
              style={[
                styles.title,
                { color: colors.textAccent },
              ]}
            >
              Ajustes
            </Text>
          </View>

          {/* Sección de apariencia */}
          <View style={styles.section}>
            <View style={styles.sectionTitleContainer}>
              <SymbolView
                name={{ android: 'palette' }}
                tintColor={colors.iconAccent}
                size={22}
              />

              <Text
                style={[
                  styles.sectionTitle,
                  { color: colors.text },
                ]}
              >
                Apariencia
              </Text>
            </View>

            <Text
              style={[
                styles.description,
                { color: colors.textSecondary },
              ]}
            >
              Personaliza el aspecto de la aplicación.
            </Text>

            <View
              style={[
                styles.optionsContainer,
                { backgroundColor: colors.backgroundElement },
              ]}
            >
              {themeOptions.map((option) => {
                const isSelected = preference === option.value;

                return (
                  <Pressable
                    key={option.value}
                    onPress={() => setPreference(option.value)}
                    style={({ pressed }) => [
                      styles.themeOption,
                      isSelected && {
                        backgroundColor: colors.backgroundSelected,
                      },
                      pressed && styles.pressed,
                    ]}
                    accessibilityRole="button"
                    accessibilityState={{
                      selected: isSelected,
                    }}
                  >
                    <View style={styles.optionContent}>
                      <SymbolView
                        name={option.symbol}
                        tintColor={
                          isSelected
                            ? colors.iconAccent
                            : colors.iconSecondary
                        }
                        size={23}
                      />

                      <Text
                        style={[
                          styles.optionLabel,
                          {
                            color: isSelected
                              ? colors.textAccent
                              : colors.text,
                          },
                        ]}
                      >
                        {option.label}
                      </Text>
                    </View>

                    {isSelected && (
                      <SymbolView
                        name={{ android: 'check_circle' }}
                        tintColor={colors.iconAccent}
                        size={22}
                      />
                    )}
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Sección de datos y almacenamiento */}
          <View style={styles.section}>
            <View style={styles.sectionTitleContainer}>
              <SymbolView
                name={{ android: 'storage' }}
                tintColor={colors.iconAccent}
                size={22}
              />

              <Text
                style={[
                  styles.sectionTitle,
                  { color: colors.text },
                ]}
              >
                Datos y almacenamiento
              </Text>
            </View>

            <View
              style={[
                styles.infoCard,
                { backgroundColor: colors.backgroundElement },
              ]}
            >
              <View style={styles.infoRow}>
                <SymbolView
                  name={{ android: 'database' }}
                  tintColor={colors.iconAccent}
                  size={23}
                />

                <View style={styles.infoTextContainer}>
                  <Text
                    style={[
                      styles.infoTitle,
                      { color: colors.text },
                    ]}
                  >
                    Almacenamiento local
                  </Text>

                  <Text
                    style={[
                      styles.infoDescription,
                      { color: colors.textSecondary },
                    ]}
                  >
                    Tu colección y sus datos se guardan en este
                    dispositivo.
                  </Text>
                </View>

                <SymbolView
                  name={{ android: 'chevron_right' }}
                  tintColor={colors.iconSecondary}
                  size={22}
                />
              </View>

              <View
                style={[
                  styles.cardDivider,
                  { backgroundColor: colors.iconSecondary },
                ]}
              />

              <View style={styles.infoRow}>
                <SymbolView
                  name={{ android: 'cloud_upload' }}
                  tintColor={colors.iconAccent}
                  size={23}
                />

                <View style={styles.infoTextContainer}>
                  <Text
                    style={[
                      styles.infoTitle,
                      { color: colors.text },
                    ]}
                  >
                    Copias de seguridad
                  </Text>

                  <Text
                    style={[
                      styles.infoDescription,
                      { color: colors.textSecondary },
                    ]}
                  >
                    Podrás respaldar y restaurar tu colección
                    mediante copias manuales.
                  </Text>
                </View>

                <SymbolView
                  name={{ android: 'chevron_right' }}
                  tintColor={colors.iconSecondary}
                  size={22}
                />
              </View>
            </View>
          </View>

          {/* Sección acerca de */}
          <View style={styles.section}>
            <View style={styles.sectionTitleContainer}>
              <SymbolView
                name={{ android: 'info' }}
                tintColor={colors.iconAccent}
                size={22}
              />

              <Text
                style={[
                  styles.sectionTitle,
                  { color: colors.text },
                ]}
              >
                Acerca de
              </Text>
            </View>

            <View
              style={[
                styles.aboutCard,
                { backgroundColor: colors.backgroundElement },
              ]}
            >
              <Image
                source={require('../../../assets/images/agregar.png')}
                style={styles.aboutImage}
                resizeMode="contain"
                accessibilityLabel="Ilustración de un carro de juguete"
              />

              <Text
                style={[
                  styles.aboutTitle,
                  { color: colors.textAccent },
                ]}
              >
                Coleccionador de Carros
              </Text>

              <Text
                style={[
                  styles.aboutDescription,
                  { color: colors.textSecondary },
                ]}
              >
                Herramienta para organizar y consultar tu colección
                de carros de juguete.
              </Text>

              <Text
                style={[
                  styles.version,
                  { color: colors.textSecondary },
                ]}
              >
                Versión 1.0.0
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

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
  brandHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  brandTitle: {
    fontFamily: Fonts.display,
    fontSize: 20,
  },
  divider: {
    height: 1,
    opacity: 0.3,
    marginVertical: Spacing.four,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginBottom: Spacing.four,
  },
  title: {
    fontFamily: Fonts.display,
    fontSize: 30,
  },
  section: {
    marginBottom: Spacing.five,
    gap: Spacing.two,
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  sectionTitle: {
    fontFamily: Fonts.semiBold,
    fontSize: 19,
  },
  description: {
    fontFamily: Fonts.regular,
    fontSize: 14,
    lineHeight: 21,
  },
  optionsContainer: {
    borderRadius: 18,
    padding: Spacing.two,
    gap: Spacing.one,
  },
  themeOption: {
    minHeight: 54,
    borderRadius: 12,
    paddingHorizontal: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  optionLabel: {
    fontFamily: Fonts.medium,
    fontSize: 15,
  },
  pressed: {
    opacity: 0.7,
  },
  infoCard: {
    borderRadius: 18,
    paddingHorizontal: Spacing.three,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.three,
    gap: Spacing.two,
  },
  infoTextContainer: {
    flex: 1,
    gap: Spacing.one,
  },
  infoTitle: {
    fontFamily: Fonts.medium,
    fontSize: 15,
  },
  infoDescription: {
    fontFamily: Fonts.regular,
    fontSize: 13,
    lineHeight: 19,
  },
  cardDivider: {
    height: 1,
    opacity: 0.25,
  },
  aboutCard: {
    borderRadius: 18,
    padding: Spacing.three,
    alignItems: 'center',
    gap: Spacing.two,
  },
  aboutImage: {
    width: 150,
    height: 110,
  },
  aboutTitle: {
    fontFamily: Fonts.display,
    fontSize: 19,
    textAlign: 'center',
  },
  aboutDescription: {
    fontFamily: Fonts.regular,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
  version: {
    fontFamily: Fonts.regular,
    fontSize: 12,
    marginTop: Spacing.one,
  },
});