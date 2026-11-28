import React, { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { IconButton } from 'react-native-paper';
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
  const navigation = useNavigation();
  const Container = withScroll ? ScrollView : View;

  return (
    <SafeAreaView
      style={[sharedStyles.screen, { backgroundColor: colors.background }]}
      edges={['top', 'bottom', 'left', 'right']}
    >
      <Container style={sharedStyles.content}>
        <View style={styles.titleRow}>
          <IconButton
            icon="menu"
            iconColor={colors.text}
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          />
          {title ? (
            <Text style={[sharedStyles.title, styles.title, { color: colors.text }]}>{title}</Text>
          ) : null}
        </View>
        {children}
      </Container>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    flex: 1,
    marginBottom: 0,
  },
});

export default ScreenWrapper;
