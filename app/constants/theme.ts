import { MD3DarkTheme, MD3LightTheme } from 'react-native-paper';

export const lightColors = {
  background: '#F4F8F2',
  surface: '#FFFFFF',
  card: '#FFFFFF',

  text: '#404040',
  textSecondary: '#5C5C5C',
  textDisabled: '#8A8A8A',

  primary: '#08924B',
  primaryDark: '#016129',
  secondary: '#485BA6',
  success: '#84C74C',
  successDisabled: '#B7DFA0',
  warning: '#485BA6',
  error: '#B3261E',
  onPrimary: '#FFFFFF',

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
  secondary: '#7B8BC4',
  success: '#84C74C',
  successDisabled: '#3F6A2A',
  warning: '#7B8BC4',
  error: '#FFB4AB',
  onPrimary: '#016129',

  border: '#2E3A30',
  inputBackground: '#1C241E',
  inputBorder: '#3A4A3C',
  inputText: '#F2F2F2',
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

export type ThemeMode = 'light' | 'dark';

export function getPaperTheme(theme: ThemeMode, colors: Colors) {
  const base = theme === 'dark' ? MD3DarkTheme : MD3LightTheme;

  return {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primary,
      secondary: colors.secondary,
      background: colors.background,
      surface: colors.surface,
      error: colors.error,
      onPrimary: colors.onPrimary,
      onBackground: colors.text,
      onSurface: colors.text,
      outline: colors.border,
    },
  };
}
