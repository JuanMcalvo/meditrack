import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Text, Avatar } from 'react-native-paper';
import sharedStyles, { COLORS, SPACING } from '../styles/sharedStyles';
import ScreenWrapper from '../components/ScreenWrapper';

function ProfileScreen() {
  return (
    <ScreenWrapper title="Mi Perfil">
      <View style={styles.header}>
        <Avatar.Icon size={80} icon="account" style={styles.avatar} />
        <Text variant="headlineSmall" style={styles.name}>Juan Pérez</Text>
        <Text variant="bodyMedium" style={styles.dni}>DNI: 12345678</Text>
      </View>

      <Card style={sharedStyles.card}>
        <Card.Content>
          <Text style={styles.sectionTitle}>Datos del Paciente</Text>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Nombre:</Text>
            <Text style={styles.value}>Juan Pérez</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>DNI:</Text>
            <Text style={styles.value}>12345678</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Obra Social:</Text>
            <Text style={styles.value}>OSDE</Text>
          </View>
        </Card.Content>
      </Card>

      <Card style={sharedStyles.card}>
        <Card.Content>
          <Text style={styles.sectionTitle}>Resumen de Prácticas</Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statLabel}>Total</Text>
            </View>

            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: COLORS.secondary }]}>1</Text>
              <Text style={styles.statLabel}>Completadas</Text>
            </View>

            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: '#FFA000' }]}>1</Text>
              <Text style={styles.statLabel}>Pendientes</Text>
            </View>

            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: COLORS.primary }]}>1</Text>
              <Text style={styles.statLabel}>En Progreso</Text>
            </View>
          </View>
        </Card.Content>
      </Card>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: SPACING * 2,
  },
  avatar: {
    backgroundColor: COLORS.primary,
  },
  name: {
    marginTop: 12,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  dni: {
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: SPACING,
    color: COLORS.text,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  label: {
    fontWeight: 'bold',
    color: COLORS.text,
    width: 100,
  },
  value: {
    flex: 1,
    color: COLORS.textSecondary,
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
    color: COLORS.text,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
});

export default ProfileScreen;
