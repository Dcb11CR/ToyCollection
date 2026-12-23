import { StyleSheet, Text, type TextProps } from 'react-native';

import { Fonts, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/**
 * Tipos de texto disponibles en ToyCollection.
 *
 * Cada tipo define una jerarquía visual y una tipografía
 * para mantener la presentación consistente en toda la aplicación.
 */
export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'small' | 'smallBold' | 'subtitle' | 'link' | 'linkPrimary' | 'code';
  themeColor?: ThemeColor;
};

/**
 * Componente de texto reutilizable.
 *
 * Aplica automáticamente el color del tema y la tipografía
 * correspondiente al tipo de texto seleccionado.
 */
export function ThemedText({
  style,
  type = 'default',
  themeColor,
  ...rest
}: ThemedTextProps) {
  const theme = useTheme();

  return (
    <Text
      style={[
        { color: theme[themeColor ?? 'text'] },
        styles[type],
        style,
      ]}
      {...rest}
    />
  );
}

/**
 * Estilos tipográficos centralizados.
 *
 * Autour One: títulos y encabezados destacados.
 * Rubik: textos generales, descripciones, enlaces y etiquetas.
 * Monoespaciada: fragmentos de código.
 */
const styles = StyleSheet.create({
  // Texto pequeño para información secundaria.
  small: {
    fontFamily: Fonts.regular,
    fontSize: 14,
    lineHeight: 20,
  },

  // Texto pequeño con mayor énfasis.
  smallBold: {
    fontFamily: Fonts.bold,
    fontSize: 14,
    lineHeight: 20,
  },

  // Texto general de la aplicación.
  default: {
    fontFamily: Fonts.regular,
    fontSize: 16,
    lineHeight: 24,
  },

  // Títulos principales.
  title: {
    fontFamily: Fonts.display,
    fontSize: 48,
    lineHeight: 52,
  },

  // Encabezados secundarios.
  subtitle: {
    fontFamily: Fonts.display,
    fontSize: 32,
    lineHeight: 44,
  },

  // Enlaces generales.
  link: {
    fontFamily: Fonts.medium,
    lineHeight: 30,
    fontSize: 14,
  },

  // Enlaces que necesitan destacar visualmente.
  // El color se obtiene del tema mediante themeColor.
  linkPrimary: {
    fontFamily: Fonts.semiBold,
    lineHeight: 30,
    fontSize: 14,
  },

  // Texto técnico que conserva una fuente monoespaciada.
  code: {
    fontFamily: Fonts.mono,
    fontSize: 12,
  },
});