import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Badge, Card, Text } from 'react-native-paper';
import sharedStyles, { COLORS } from '../styles/sharedStyles';
import { HomeStackParamList, PracticaMedica } from '../types/navigation';

interface PracticaCardProps {
  practica: PracticaMedica;
}

type HomeNavigation = NativeStackNavigationProp<HomeStackParamList, 'Home'>;

function getEstadoColor(estado: PracticaMedica['estado']) {
  switch (estado) {
    case 'completada':
      return COLORS.secondary;
    case 'pendiente':
      return '#FFA000';
    case 'en_progreso':
      return COLORS.primary;
  }
}

function getEstadoLabel(estado: PracticaMedica['estado']) {
  switch (estado) {
    case 'completada':
      return 'Completada';
    case 'pendiente':
      return 'Pendiente';
    case 'en_progreso':
      return 'En Progreso';
  }
}

function PracticaCard({ practica }: PracticaCardProps) {
  // Hook de navegación usado fuera de una pantalla.
  const navigation = useNavigation<HomeNavigation>();

  return (
    <Card
      style={sharedStyles.card}
      // push agrega una nueva instancia de Details a la pila.
      onPress={() => navigation.push('Details', { practica })}
    >
      <Card.Content>
        <View style={styles.header}>
          <Text style={styles.title}>{practica.especialidad}</Text>
          <Badge style={[styles.badge, { backgroundColor: getEstadoColor(practica.estado) }]}>
            {getEstadoLabel(practica.estado)}
          </Badge>
        </View>
        <Text variant="bodyMedium" style={styles.doctor}>{practica.medico}</Text>
        <Text variant="bodySmall" style={styles.detail}>{practica.diagnostico}</Text>
        <Text variant="bodySmall" style={styles.detail}>Fecha: {practica.fecha}</Text>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  badge: {
    borderRadius: 4,
  },
  doctor: {
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  detail: {
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
});

export default PracticaCard;
