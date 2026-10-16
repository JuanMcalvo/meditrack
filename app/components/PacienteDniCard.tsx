import React from 'react';
import { StyleSheet, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button, Card, Text } from 'react-native-paper';
import { HomeStackParamList } from '../types/navigation';
import { useTheme } from '../context/ThemeContext';
import { SPACING } from '../styles/sharedStyles';

type HomeRoute = RouteProp<HomeStackParamList, 'Home'>;
type HomeNavigation = NativeStackNavigationProp<HomeStackParamList, 'Home'>;

function PacienteDniCard() {
  const { theme, colors, toggleTheme } = useTheme();
  const route = useRoute<HomeRoute>();
  const navigation = useNavigation<HomeNavigation>();
  const { paciente } = route.params;

  return (
    <Card style={[styles.card, { backgroundColor: colors.primary }]}>
      <Card.Content>
        <View style={styles.header}>
          <Text variant="titleMedium" style={[styles.label, { color: colors.onPrimary }]}>
            Paciente DNI:
          </Text>
          <Button
            mode="text"
            textColor={colors.onPrimary}
            compact
            onPress={toggleTheme}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </Button>
        </View>
        <Text variant="headlineSmall" style={[styles.value, { color: colors.onPrimary }]}>
          {paciente.dni}
        </Text>
        <Text style={[styles.patientInfo, { color: colors.onPrimary }]}>{paciente.nombre}</Text>
        <Text style={[styles.patientInfo, { color: colors.onPrimary }]}>{paciente.obraSocial}</Text>
        <Button
          mode="text"
          textColor={colors.onPrimary}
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
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    opacity: 0.8,
  },
  value: {
    fontWeight: 'bold',
  },
  patientInfo: {
    marginTop: 2,
  },
  button: {
    alignSelf: 'flex-start',
    marginTop: 4,
    marginLeft: -8,
  },
});

export default PacienteDniCard;
