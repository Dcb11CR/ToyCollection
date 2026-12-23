import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Spacing } from '@/constants/theme';

/**
 * Pantalla de ajustes de Colección de Carros.
 *
 * Organiza las opciones de configuración de la aplicación
 * en secciones independientes y permite desplazarse
 * verticalmente por todo su contenido.
 */
export default function SettingsScreen() {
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
      {/* Permite desplazarse por el contenido de Ajustes */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Encabezado de la pantalla */}
        <View style={styles.header}>
          <Text style={[styles.eyebrow, { color: colors.textSecondary }]}>
            CONFIGURACIÓN
          </Text>

          <Text style={[styles.title, { color: colors.text }]}>
            Ajustes
          </Text>

          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Administra las preferencias y opciones de tu aplicación.
          </Text>
        </View>

        {/* Preferencias de apariencia */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Apariencia
          </Text>

          <View
            style={[
              styles.settingsCard,
              { backgroundColor: colors.backgroundElement },
            ]}
          >
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              Tema de la aplicación
            </Text>

            <Text style={[styles.cardDescription, { color: colors.textSecondary }]}>
              Personaliza la apariencia de Colección de Carros.
            </Text>

            {/* Opciones de tema que se implementarán posteriormente */}
            <View style={styles.optionsContainer}>
              <Text style={[styles.optionText, { color: colors.textSecondary }]}>
                Claro
              </Text>

              <Text style={[styles.optionText, { color: colors.textSecondary }]}>
                Oscuro
              </Text>

              <Text style={[styles.optionText, { color: colors.textSecondary }]}>
                Automático
              </Text>
            </View>
          </View>
        </View>

        {/* Administración de los datos */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Datos y almacenamiento
          </Text>

          <View
            style={[
              styles.settingsCard,
              { backgroundColor: colors.backgroundElement },
            ]}
          >
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              Almacenamiento local
            </Text>

            <Text style={[styles.cardDescription, { color: colors.textSecondary }]}>
              Consulta y administra los datos de tu colección almacenados
              en este dispositivo.
            </Text>

            <View style={styles.cardDivider} />

            <Text style={[styles.cardTitle, { color: colors.text }]}>
              Copias de seguridad
            </Text>

            <Text style={[styles.cardDescription, { color: colors.textSecondary }]}>
              Gestiona la exportación e importación manual de tu colección.
            </Text>
          </View>
        </View>

        {/* Información general de la aplicación */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Acerca de
          </Text>

          <View
            style={[
              styles.settingsCard,
              { backgroundColor: colors.backgroundElement },
            ]}
          >
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              Colección de Carros
            </Text>

            <Text style={[styles.cardDescription, { color: colors.textSecondary }]}>
              Aplicación personal para organizar y consultar tu colección
              de carros de juguete.
            </Text>

            <Text style={[styles.version, { color: colors.textSecondary }]}>
              Versión 1.0.0
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/**
 * Estilos propios de la pantalla de ajustes.
 *
 * Los colores y espacios se obtienen de la configuración centralizada.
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
    paddingTop: Spacing.five,
    paddingBottom: Spacing.four,
    gap: Spacing.four,
  },
  header: {
    gap: Spacing.two,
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
  section: {
    gap: Spacing.two,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  settingsCard: {
    padding: Spacing.four,
    borderRadius: 16,
    gap: Spacing.two,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  cardDescription: {
    fontSize: 14,
    lineHeight: 22,
  },
  optionsContainer: {
    marginTop: Spacing.two,
    gap: Spacing.two,
  },
  optionText: {
    fontSize: 14,
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#80808040',
    marginVertical: Spacing.two,
  },
  version: {
    fontSize: 12,
    marginTop: Spacing.two,
  },
});