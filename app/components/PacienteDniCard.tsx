import React from 'react';
import { StyleSheet } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button, Card, Text } from 'react-native-paper';
import { HomeStackParamList } from '../types/navigation';
import { COLORS, SPACING } from '../styles/sharedStyles';

type HomeRoute = RouteProp<HomeStackParamList, 'Home'>;
type HomeNavigation = NativeStackNavigationProp<HomeStackParamList, 'Home'>;

function PacienteDniCard() {
  // Hook de ruta usado fuera de una pantalla.
  const route = useRoute<HomeRoute>();
  const navigation = useNavigation<HomeNavigation>();
  const { paciente } = route.params;

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium" style={styles.label}>Paciente DNI:</Text>
        <Text variant="headlineSmall" style={styles.value}>{paciente.dni}</Text>
        <Text style={styles.patientInfo}>{paciente.nombre}</Text>
        <Text style={styles.patientInfo}>{paciente.obraSocial}</Text>
        <Button
          mode="text"
          textColor="white"
          compact
          onPress={() => navigation.replace('BuscarPaciente')}
          style={styles.button}
        >
          Cambiar paciente
        </Button>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: SPACING,
    backgroundColor: COLORS.primary,
  },
  label: {
    color: 'rgba(255,255,255,0.8)',
  },
  value: {
    color: 'white',
    fontWeight: 'bold',
  },
  patientInfo: {
    color: 'white',
    marginTop: 2,
  },
  button: {
    alignSelf: 'flex-start',
    marginTop: 4,
    marginLeft: -8,
  },
});

export default PacienteDniCard;
