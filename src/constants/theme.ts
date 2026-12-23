/**
 * Configuración visual centralizada de ToyCollection.
 *
 * Contiene los colores, tipografías y espacios compartidos
 * por las pantallas y componentes de la aplicación.
 */

import '@/global.css';

import { Platform } from 'react-native';

/**
 * Paletas de colores de ToyCollection.
 *
 * Tema claro: tonos cálidos, neutros y detalles dorados.
 * Tema oscuro: tonos azulados, marfil y detalles cobre.
 */
export const Colors = {
  light: {
    // Fondos y superficies.
    background: '#E7E5DF',
    backgroundElement: '#F7F5EF',
    backgroundSelected: '#F7F5EF',

    // Textos.
    text: '#75634D',
    textSecondary: '#898074',
    textAccent: '#B77B32',

    // Iconos.
    icon: '#75634D',
    iconAccent: '#B77B32',
    iconSecondary: '#898074',
  },

  dark: {
    // Fondos y superficies.
    background: '#171A21',
    backgroundElement: '#252B36',
    backgroundSelected: '#252B36',

    // Textos.
    text: '#D7C5A5',
    textSecondary: '#AAB3C2',
    textAccent: '#D7A85B',

    // Iconos.
    icon: '#D7C5A5',
    iconAccent: '#D7A85B',
    iconSecondary: '#AAB3C2',
  },
} as const;

/**
 * Tipografías de ToyCollection.
 *
 * Autour One: títulos destacados.
 * Rubik: descripciones, botones, navegación y contenido general.
 */
export const Fonts = {
  display: 'AutourOne_400Regular',
  regular: 'Rubik_400Regular',
  medium: 'Rubik_500Medium',
  semiBold: 'Rubik_600SemiBold',
  bold: 'Rubik_700Bold',

  // Familia monoespaciada conservada para los componentes existentes.
  mono: Platform.select({
    ios: 'ui-monospace',
    default: 'monospace',
    web: 'var(--font-mono)',
  }),
} as const;

/**
 * Configuración tipográfica según la plataforma.
 */
export const PlatformFonts = Platform.select({
  ios: {
    sans: Fonts.regular,
    display: Fonts.display,
  },
  default: {
    sans: Fonts.regular,
    display: Fonts.display,
  },
  web: {
    sans: Fonts.regular,
    display: Fonts.display,
  },
});

/**
 * Tipos de colores disponibles en ambos temas.
 */
export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

/**
 * Espaciado compartido por los componentes y pantallas.
 */
export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

/**
 * Espacio reservado para la barra de navegación inferior.
 */
export const BottomTabInset = Platform.select({
  ios: 50,
  android: 80,
}) ?? 0;

/**
 * Anchura máxima del contenido en pantallas grandes.
 */
export const MaxContentWidth = 800;