import React, { ReactNode } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import sharedStyles from '../styles/sharedStyles';

interface ScreenWrapperProps {
  children: ReactNode;
  title?: string;
  withScroll?: boolean;
}

function ScreenWrapper({ children, title, withScroll = false }: ScreenWrapperProps) {
  const { colors } = useTheme();
  const Container = withScroll ? ScrollView : View;

  return (
    <SafeAreaView
      style={[sharedStyles.screen, { backgroundColor: colors.background }]}
      edges={['top', 'bottom', 'left', 'right']}
    >
      <Container style={sharedStyles.content}>
        {title && (
          <Text style={[sharedStyles.title, { color: colors.text }]}>{title}</Text>
        )}
        {children}
      </Container>
    </SafeAreaView>
  );
}

export default ScreenWrapper;
