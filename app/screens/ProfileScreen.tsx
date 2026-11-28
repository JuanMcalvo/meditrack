import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { Avatar, Button, Card, Text } from 'react-native-paper';
import ScreenWrapper from '../components/ScreenWrapper';
import { usePaciente } from '../context/PacienteContext';
import { useSecretario } from '../context/SecretarioContext';
import { useTheme } from '../context/ThemeContext';
import sharedStyles, { SPACING } from '../styles/sharedStyles';
import { TabParamList } from '../types/navigation';

function ProfileScreen() {
  const { theme, colors, toggleTheme } = useTheme();
  const { nombre, setNombre } = useSecretario();
  const { setPaciente } = usePaciente();
  const navigation = useNavigation<BottomTabNavigationProp<TabParamList>>();

  const cerrarSesion = () => {
    setNombre('');
    setPaciente(null);
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {
            name: 'HomeTab',
            state: {
              index: 0,
              routes: [{ name: 'Secretario' }],
            },
          },
          { name: 'ProfileTab' },
        ],
      })
    );
  };

  return (
    <ScreenWrapper title="Perfil">
      <View style={styles.header}>
        <Avatar.Icon size={80} icon="account-tie" style={{ backgroundColor: colors.primary }} />
        <Text variant="headlineSmall" style={[styles.name, { color: colors.text }]}>
          {nombre || 'Secretario'}
        </Text>
        <Text variant="bodyMedium" style={[styles.role, { color: colors.textSecondary }]}>
          Secretario
        </Text>
      </View>

      <Card style={[sharedStyles.card, { backgroundColor: colors.card }]}>
        <Card.Content>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Sesión</Text>
          <View style={styles.infoRow}>
            <Text style={[styles.label, { color: colors.text }]}>Nombre</Text>
            <Text style={[styles.value, { color: colors.textSecondary }]}>{nombre || 'Sin nombre'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={[styles.label, { color: colors.text }]}>Rol</Text>
            <Text style={[styles.value, { color: colors.textSecondary }]}>Secretario</Text>
          </View>
        </Card.Content>
      </Card>

      <Button mode="contained" onPress={toggleTheme} style={sharedStyles.button}>
        {theme === 'light' ? '🌙 Modo oscuro' : '☀️ Modo claro'}
      </Button>

      <Button
        mode="outlined"
        icon="logout"
        textColor={colors.error}
        onPress={cerrarSesion}
        style={[styles.logout, { borderColor: colors.error }]}
      >
        Cerrar sesión
      </Button>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: SPACING * 2,
  },
  name: {
    marginTop: 12,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  role: {
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: SPACING,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  label: {
    fontWeight: 'bold',
    width: 110,
  },
  value: {
    flex: 1,
  },
  logout: {
    marginTop: SPACING,
    borderColor: 'transparent',
  },
});

export default ProfileScreen;
