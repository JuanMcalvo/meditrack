import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import { getPaperTheme } from './constants/theme';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import TabNavigator from './navigation/TabNavigator';

function RootLayoutNav() {
  const { theme, colors } = useTheme();

  return (
    <PaperProvider theme={getPaperTheme(theme, colors)}>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <TabNavigator />
    </PaperProvider>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <RootLayoutNav />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
