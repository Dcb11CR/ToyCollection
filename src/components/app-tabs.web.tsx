import {
  TabList,
  TabListProps,
  Tabs,
  TabSlot,
  TabTrigger,
  TabTriggerSlotProps,
} from 'expo-router/ui';
import { SymbolView } from 'expo-symbols';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, useColorScheme, View } from 'react-native';

import {
  Colors,
  Fonts,
  MaxContentWidth,
  Spacing,
} from '@/constants/theme';

import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

/**
 * Navegación principal de ToyCollection para web.
 *
 * Mantiene las mismas secciones y etiquetas que la navegación
 * de Android: Inicio, Colección y Escanear.
 */
export default function AppTabs() {
  return (
    <Tabs>
      {/* Contenido de la pantalla seleccionada */}
      <TabSlot style={styles.tabSlot} />

      {/* Barra de navegación inferior */}
      <TabList asChild>
        <CustomTabList>
          {/* Pestaña de inicio */}
          <TabTrigger name="index" asChild>
            <TabButton symbol={{ ios: 'house.fill', web: 'home' }}>
              Inicio
            </TabButton>
          </TabTrigger>

          {/* Pestaña de colección */}
          <TabTrigger name="collection" href="/collection" asChild>
            <TabButton symbol={{ ios: 'car.fill', web: 'directions_car' }}>
              Colección
            </TabButton>
          </TabTrigger>

          {/* Pestaña de escaneo */}
          <TabTrigger name="scanner" href="/scanner" asChild>
            <TabButton symbol={{ ios: 'qrcode.viewfinder', web: 'qr_code_scanner' }}>
              Escanear
            </TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

/**
 * Propiedades de cada botón de navegación.
 */
type TabButtonProps = Omit<TabTriggerSlotProps, 'ref'> &
  Pick<ComponentProps<typeof Pressable>, 'ref'> & {
    symbol: ComponentProps<typeof SymbolView>['name'];
  };

/**
 * Botón reutilizable para las pestañas.
 *
 * Cambia el color del icono y del texto según la selección
 * y el tema configurado en el dispositivo.
 */
export function TabButton({
  children,
  isFocused,
  symbol,
  ...props
}: TabButtonProps) {
  const colorScheme = useColorScheme();

  // Obtiene la paleta correspondiente al tema activo.
  const colors = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

  // El icono utiliza el color de acento cuando está seleccionado.
  const iconColor = isFocused
    ? colors.iconAccent
    : colors.iconSecondary;

  // La etiqueta también cambia según el estado de selección.
  const labelColor = isFocused
    ? 'textAccent'
    : 'textSecondary';

  return (
    <Pressable
      {...props}
      style={({ pressed }) => [
        styles.tabButton,
        pressed && styles.pressed,
      ]}
    >
      <ThemedView
        type={isFocused ? 'backgroundSelected' : 'backgroundElement'}
        style={styles.tabButtonView}
      >
        {/* Icono de la sección */}
        <SymbolView
          name={symbol}
          tintColor={iconColor}
          size={22}
        />

        {/* Nombre de la sección con la tipografía Rubik */}
        <ThemedText
          type="small"
          themeColor={labelColor}
          style={styles.tabLabel}
        >
          {children}
        </ThemedText>
      </ThemedView>
    </Pressable>
  );
}

/**
 * Contenedor de la barra de navegación.
 *
 * Centra las tres pestañas y limita su anchura máxima
 * para mantener una presentación ordenada en pantallas grandes.
 */
export function CustomTabList(props: TabListProps) {
  return (
    <View {...props} style={styles.tabListContainer}>
      <ThemedView type="backgroundElement" style={styles.innerContainer}>
        {props.children}
      </ThemedView>
    </View>
  );
}

/**
 * Estilos de la navegación web.
 */
const styles = StyleSheet.create({
  tabSlot: {
    height: '100%',
  },
  tabListContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: Spacing.three,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  innerContainer: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.five,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexGrow: 1,
    gap: Spacing.two,
    maxWidth: MaxContentWidth,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
  },
  tabButtonView: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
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