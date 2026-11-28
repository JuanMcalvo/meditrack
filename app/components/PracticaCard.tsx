import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Badge, Card, Text } from 'react-native-paper';
import sharedStyles from '../styles/sharedStyles';
import { Colors } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { HomeStackParamList, PracticaMedica } from '../types/navigation';

interface PracticaCardProps {
  practica: PracticaMedica;
}

type HomeNavigation = NativeStackNavigationProp<HomeStackParamList, 'Home'>;

function getEstadoColor(estado: PracticaMedica['estado'], colors: Colors) {
  switch (estado) {
    case 'completada':
      return colors.primaryDark;
    case 'pendiente':
      return colors.secondary;
    case 'en_progreso':
      return colors.primary;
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
  const { colors } = useTheme();
  const navigation = useNavigation<HomeNavigation>();

  return (
    <Card
      style={[sharedStyles.card, { backgroundColor: colors.card }]}
      onPress={() => navigation.push('Details', { practica })}
    >
      <Card.Content>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            {practica.practica || practica.especialidad}
          </Text>
          <Badge style={[styles.badge, { backgroundColor: getEstadoColor(practica.estado, colors) }]}>
            {getEstadoLabel(practica.estado)}
          </Badge>
        </View>
        <Text variant="bodyMedium" style={[styles.doctor, { color: colors.textSecondary }]}>
          {practica.medico} · {practica.especialidad}
        </Text>
        <Text variant="bodySmall" style={[styles.detail, { color: colors.textSecondary }]}>
          {practica.diagnostico}
        </Text>
        <Text variant="bodySmall" style={[styles.detail, { color: colors.textSecondary }]}>
          Fecha: {practica.fecha}
        </Text>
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
  },
  badge: {
    borderRadius: 4,
  },
  doctor: {
    marginBottom: 4,
  },
  detail: {
    marginBottom: 4,
  },
});

export default PracticaCard;
