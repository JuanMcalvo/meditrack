import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Card, Text, Button, Badge } from 'react-native-paper';
import { DetailsScreenProps } from '../types/navigation';
import { Colors } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import sharedStyles, { RADIUS, SPACING } from '../styles/sharedStyles';
import ScreenWrapper from '../components/ScreenWrapper';

function getEstadoColor(estado: string, colors: Colors) {
  switch (estado) {
    case 'completada':
      return colors.primaryDark;
    case 'pendiente':
      return colors.secondary;
    case 'en_progreso':
      return colors.primary;
    default:
      return colors.textDisabled;
  }
}

function getEstadoLabel(estado: string) {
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
}

function DetailsScreen({ route, navigation }: DetailsScreenProps) {
  const { colors } = useTheme();
  const { practica } = route.params || {};

  return (
    <ScreenWrapper title="Detalle de Práctica" withScroll>
      {practica ? (
        <>
          <Card style={[sharedStyles.card, { backgroundColor: colors.card }]}>
            <Card.Content>
              <View style={styles.header}>
                <Text style={[styles.especialidad, { color: colors.text }]}>
                  {practica.especialidad}
                </Text>
                <Badge
                  style={[
                    styles.badge,
                    { backgroundColor: getEstadoColor(practica.estado, colors) },
                  ]}
                >
                  {getEstadoLabel(practica.estado)}
                </Badge>
              </View>

              <View style={styles.infoRow}>
                <Text style={[styles.label, { color: colors.text }]}>Práctica:</Text>
                <Text style={[styles.value, { color: colors.textSecondary }]}>
                  {practica.practica || 'Sin dato'}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={[styles.label, { color: colors.text }]}>Médico:</Text>
                <Text style={[styles.value, { color: colors.textSecondary }]}>
                  {practica.medico}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={[styles.label, { color: colors.text }]}>Fecha:</Text>
                <Text style={[styles.value, { color: colors.textSecondary }]}>
                  {practica.fecha}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={[styles.label, { color: colors.text }]}>Diagnóstico:</Text>
                <Text style={[styles.value, { color: colors.textSecondary }]}>
                  {practica.diagnostico}
                </Text>
              </View>

              {practica.foto ? (
                <View style={styles.fotoBlock}>
                  <Text style={[styles.label, { color: colors.text }]}>Documentación</Text>
                  <Image source={{ uri: practica.foto }} style={styles.foto} />
                </View>
              ) : null}
            </Card.Content>
          </Card>

          <Button
            mode="contained-tonal"
            onPress={() => navigation.goBack()}
            style={sharedStyles.button}
          >
            Volver Atrás
          </Button>
        </>
      ) : (
        <Text style={{ color: colors.text }}>No se recibió información de la práctica</Text>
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
    width: 100,
  },
  value: {
    flex: 1,
  },
  fotoBlock: {
    marginTop: 8,
  },
  foto: {
    width: '100%',
    height: 220,
    borderRadius: RADIUS,
    marginTop: 8,
  },
});

export default DetailsScreen;
