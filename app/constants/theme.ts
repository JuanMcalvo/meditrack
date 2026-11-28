import { MD3DarkTheme, MD3LightTheme, MD3Theme } from 'react-native-paper';

export const lightColors = {
  background: '#F4F8F2',
  surface: '#FFFFFF',
  card: '#FFFFFF',

  text: '#404040',
  textSecondary: '#5C5C5C',
  textDisabled: '#8A8A8A',

  primary: '#08924B',
  primaryDark: '#016129',
  primaryContainer: '#B8E8C8',
  onPrimaryContainer: '#014022',
  secondary: '#485BA6',
  secondaryContainer: '#DDE3FF',
  onSecondaryContainer: '#152A6E',
  success: '#84C74C',
  successDisabled: '#B7DFA0',
  warning: '#C47B00',
  error: '#B3261E',
  errorContainer: '#F9DEDC',
  onErrorContainer: '#410E0B',
  onPrimary: '#FFFFFF',
  surfaceVariant: '#E7F0E4',
  onSurfaceVariant: '#3E4A3C',

  border: '#D5E0D2',
  inputBackground: '#FFFFFF',
  inputBorder: '#C5D4C2',
  inputText: '#404040',
};

export type Colors = typeof lightColors;

export const darkColors: Colors = {
  background: '#101410',
  surface: '#1C241E',
  card: '#1C241E',

  text: '#F2F2F2',
  textSecondary: '#C8D0C6',
  textDisabled: '#8E968C',

  primary: '#84C74C',
  primaryDark: '#016129',
  primaryContainer: '#015C28',
  onPrimaryContainer: '#C8F5D4',
  secondary: '#7B8BC4',
  secondaryContainer: '#2C3D78',
  onSecondaryContainer: '#DDE3FF',
  success: '#84C74C',
  successDisabled: '#3F6A2A',
  warning: '#F0B429',
  error: '#FFB4AB',
  errorContainer: '#93000A',
  onErrorContainer: '#FFDAD6',
  onPrimary: '#016129',
  surfaceVariant: '#2A362C',
  onSurfaceVariant: '#C8D0C6',

  border: '#2E3A30',
  inputBackground: '#1C241E',
  inputBorder: '#3A4A3C',
  inputText: '#F2F2F2',
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

export type ThemeMode = 'light' | 'dark';

export function getPaperTheme(theme: ThemeMode, colors: Colors): MD3Theme {
  const base = theme === 'dark' ? MD3DarkTheme : MD3LightTheme;

  return {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primary,
      onPrimary: colors.onPrimary,
      primaryContainer: colors.primaryContainer,
      onPrimaryContainer: colors.onPrimaryContainer,
      secondary: colors.secondary,
      onSecondary: colors.onPrimary,
      secondaryContainer: colors.secondaryContainer,
      onSecondaryContainer: colors.onSecondaryContainer,
      background: colors.background,
      onBackground: colors.text,
      surface: colors.surface,
      onSurface: colors.text,
      surfaceVariant: colors.surfaceVariant,
      onSurfaceVariant: colors.onSurfaceVariant,
      error: colors.error,
      onError: '#FFFFFF',
      errorContainer: colors.errorContainer,
      onErrorContainer: colors.onErrorContainer,
      outline: colors.border,
      outlineVariant: colors.inputBorder,
    },
  };
}
