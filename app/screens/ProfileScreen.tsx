import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Card, Text, Avatar } from 'react-native-paper';
import { useTheme } from '../context/ThemeContext';
import sharedStyles, { SPACING } from '../styles/sharedStyles';
import ScreenWrapper from '../components/ScreenWrapper';

function ProfileScreen() {
  const { theme, colors, toggleTheme } = useTheme();

  return (
    <ScreenWrapper title="Mi Perfil">
      <View style={styles.header}>
        <Avatar.Icon size={80} icon="account" style={{ backgroundColor: colors.primary }} />
        <Text variant="headlineSmall" style={[styles.name, { color: colors.text }]}>
          Juan Pérez
        </Text>
        <Text variant="bodyMedium" style={[styles.dni, { color: colors.textSecondary }]}>
          DNI: 12345678
        </Text>
      </View>

      <Card style={[sharedStyles.card, { backgroundColor: colors.card }]}>
        <Card.Content>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Datos del Paciente</Text>

          <View style={styles.infoRow}>
            <Text style={[styles.label, { color: colors.text }]}>Nombre:</Text>
            <Text style={[styles.value, { color: colors.textSecondary }]}>Juan Pérez</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={[styles.label, { color: colors.text }]}>DNI:</Text>
            <Text style={[styles.value, { color: colors.textSecondary }]}>12345678</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={[styles.label, { color: colors.text }]}>Obra Social:</Text>
            <Text style={[styles.value, { color: colors.textSecondary }]}>OSDE</Text>
          </View>
        </Card.Content>
      </Card>

      <Card style={[sharedStyles.card, { backgroundColor: colors.card }]}>
        <Card.Content>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Resumen de Prácticas</Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.text }]}>3</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Total</Text>
            </View>

            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.success }]}>1</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Completadas</Text>
            </View>

            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.secondary }]}>1</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Pendientes</Text>
            </View>

            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.primary }]}>1</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>En Progreso</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Button mode="contained" onPress={toggleTheme} style={sharedStyles.button}>
        {theme === 'light' ? '🌙 Modo oscuro' : '☀️ Modo claro'}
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
  },
  dni: {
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
    width: 100,
  },
  value: {
    flex: 1,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
  },
});

export default ProfileScreen;
