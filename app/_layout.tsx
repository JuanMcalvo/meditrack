import React, { useMemo } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import { getPaperTheme } from './constants/theme';
import { PacienteProvider } from './context/PacienteContext';
import { SecretarioProvider } from './context/SecretarioContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import DrawerNavigator from './navigation/DrawerNavigator';

function RootLayoutNav() {
  const { theme, colors } = useTheme();
  const paperTheme = useMemo(() => getPaperTheme(theme, colors), [theme, colors]);

  return (
    <PaperProvider theme={paperTheme}>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <DrawerNavigator />
    </PaperProvider>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <SecretarioProvider>
            <PacienteProvider>
              <RootLayoutNav />
            </PacienteProvider>
          </SecretarioProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
