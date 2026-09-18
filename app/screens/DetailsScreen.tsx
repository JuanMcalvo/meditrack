import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Text, Button, Badge } from 'react-native-paper';
import { DetailsScreenProps } from '../types/navigation';
import sharedStyles, { COLORS, SPACING } from '../styles/sharedStyles';
import ScreenWrapper from '../components/ScreenWrapper';

function DetailsScreen({ route, navigation }: DetailsScreenProps) {
  const { practica } = route.params || {};

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'completada':
        return COLORS.secondary;
      case 'pendiente':
        return '#FFA000';
      case 'en_progreso':
        return COLORS.primary;
      default:
        return 'gray';
    }
  };

  const getEstadoLabel = (estado: string) => {
    switch (estado) {
      case 'completada':
        return 'Completada';
      case 'pendiente':
        return 'Pendiente';
      case 'en_progreso':
        return 'En Progreso';
      default:
        return estado;
    }
  };

  return (
    <ScreenWrapper title="Detalle de Práctica">
      {practica ? (
        <>
          <Card style={sharedStyles.card}>
            <Card.Content>
              <View style={styles.header}>
                <Text style={styles.especialidad}>{practica.especialidad}</Text>
                <Badge style={[styles.badge, { backgroundColor: getEstadoColor(practica.estado) }]}>
                  {getEstadoLabel(practica.estado)}
                </Badge>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.label}>Médico:</Text>
                <Text style={styles.value}>{practica.medico}</Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.label}>Fecha:</Text>
                <Text style={styles.value}>{practica.fecha}</Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.label}>Diagnóstico:</Text>
                <Text style={styles.value}>{practica.diagnostico}</Text>
              </View>
            </Card.Content>
          </Card>

          <Button
            mode="contained-tonal"
            onPress={() => navigation.goBack()}
            textColor={COLORS.primary}
            style={sharedStyles.button}
          >
            Volver Atrás
          </Button>
        </>
      ) : (
        <Text>No se recibió información de la práctica</Text>
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING,
  },
  especialidad: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  badge: {
    borderRadius: 4,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 12,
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
});

export default DetailsScreen;
