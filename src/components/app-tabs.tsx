import {
  TabList,
  TabSlot,
  TabTrigger,
  Tabs,
  type TabTriggerSlotProps,
} from 'expo-router/ui';
import { SymbolView } from 'expo-symbols';
import type { ComponentProps } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  Fonts,
  Spacing,
} from '@/constants/theme';
import { useAppTheme } from '@/contexts/theme-context';

/**
 * Navegación principal de ToyCollection para Android.
 *
 * Registra las cuatro rutas de navegación, pero muestra
 * únicamente las tres secciones principales en la barra.
 */
export default function AppTabs() {
  const { colors } = useAppTheme();

  return (
    <Tabs>
      {/* Contenido de la pantalla seleccionada */}
      <TabSlot style={styles.tabSlot} />

      {/* Barra inferior visible con las tres secciones principales */}
      <View
        style={[
          styles.tabListContainer,
          { backgroundColor: colors.background },
        ]}
      >
        <View
          style={[
            styles.innerContainer,
            { backgroundColor: colors.backgroundElement },
          ]}
        >
          {/* Botón de inicio */}
          <TabTrigger name="index" asChild>
            <TabButton
              symbol={{
                ios: 'house.fill',
                android: 'home',
                web: 'home',
              }}
            >
              Inicio
            </TabButton>
          </TabTrigger>

          {/* Botón de colección */}
          <TabTrigger name="collection" asChild>
            <TabButton
              symbol={{
                ios: 'car.fill',
                android: 'directions_car',
                web: 'directions_car',
              }}
            >
              Colección
            </TabButton>
          </TabTrigger>

          {/* Botón de escaneo */}
          <TabTrigger name="scanner" asChild>
            <TabButton
              symbol={{
                ios: 'qrcode.viewfinder',
                android: 'qr_code_scanner',
                web: 'qr_code_scanner',
              }}
            >
              Escanear
            </TabButton>
          </TabTrigger>
        </View>
      </View>

      {/* Registro de rutas sin mostrar botones adicionales */}
      <TabList style={styles.hiddenTabList}>
        <TabTrigger name="index" href="/" />
        <TabTrigger name="collection" href="/collection" />
        <TabTrigger name="scanner" href="/scanner" />
        <TabTrigger name="settings" href="/settings" />
      </TabList>
    </Tabs>
  );
}

/**
 * Propiedades de cada botón de navegación.
 */
type TabButtonProps = Omit<TabTriggerSlotProps, 'ref'> & {
  symbol: ComponentProps<typeof SymbolView>['name'];
};

/**
 * Botón reutilizable para las pestañas.
 *
 * Cambia los colores del icono, el texto y el fondo
 * dependiendo de la sección seleccionada y del tema activo.
 */
function TabButton({
  children,
  isFocused,
  symbol,
  ...props
}: TabButtonProps) {
  // Obtiene los colores del tema seleccionado en Ajustes.
  const { colors } = useAppTheme();

  // Aplica el color de acento al icono seleccionado.
  const iconColor = isFocused
    ? colors.iconAccent
    : colors.iconSecondary;

  // Aplica el color correspondiente al texto.
  const labelColor = isFocused
    ? colors.textAccent
    : colors.textSecondary;

  return (
    <Pressable
      {...props}
      style={({ pressed }) => [
        styles.tabButton,
        pressed && styles.pressed,
      ]}
    >
      <View
        style={[
          styles.tabButtonView,
          {
            backgroundColor: isFocused
              ? colors.backgroundSelected
              : colors.backgroundElement,
          },
        ]}
      >
        {/* Icono de la sección */}
        <SymbolView
          name={symbol}
          tintColor={iconColor}
          size={22}
        />

        {/* Etiqueta de la pestaña */}
        <Text
          style={[
            styles.tabLabel,
            { color: labelColor },
          ]}
        >
          {children}
        </Text>
      </View>
    </Pressable>
  );
}

/**
 * Estilos de la navegación de Android.
 */
const styles = StyleSheet.create({
  tabSlot: {
    flex: 1,
  },
  tabListContainer: {
    width: '100%',
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.six,
    alignItems: 'center',
  },
  innerContainer: {
    width: '100%',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.two,
    borderRadius: Spacing.four,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    gap: Spacing.two,
  },
  hiddenTabList: {
    display: 'none',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
  },
  tabButtonView: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.two,
    borderRadius: Spacing.three,
    gap: Spacing.one,
  },
  tabLabel: {
    fontFamily: Fonts.regular,
  },
  pressed: {
    opacity: 0.7,
  },
});
