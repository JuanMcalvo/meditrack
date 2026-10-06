import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import ScreenWrapper from '../components/ScreenWrapper';
import { useTheme } from '../context/ThemeContext';
import sharedStyles, { SPACING } from '../styles/sharedStyles';
import { BuscarPacienteScreenProps } from '../types/navigation';
import useBuscarPaciente from '../hooks/useBuscarPaciente';

function BuscarPacienteScreen({ navigation }: BuscarPacienteScreenProps) {
  const { theme, colors, toggleTheme } = useTheme();
  const [dni, setDni] = useState('');
  const [noEncontrado, setNoEncontrado] = useState(false);
  const { buscarPaciente, loading, error } = useBuscarPaciente();

  const handleBuscar = async () => {
    const dniConfirmado = dni.trim();

    if (!dniConfirmado) {
      return;
    }

    setNoEncontrado(false);
    const paciente = await buscarPaciente(dniConfirmado);

    if (paciente) {
      navigation.replace('Home', { paciente });
    } else {
      setNoEncontrado(true);
    }
  };

  return (
    <ScreenWrapper title="MediTrack">
      <View style={styles.themeRow}>
        <Button compact onPress={toggleTheme}>
          {theme === 'light' ? '🌙' : '☀️'}
        </Button>
      </View>
      <View style={styles.container}>
        <Text style={[styles.welcomeText, { color: colors.text }]}>
          Ingrese el DNI del paciente
        </Text>
        <TextInput
          label="Número de DNI"
          value={dni}
          onChangeText={setDni}
          keyboardType="numeric"
          mode="outlined"
          style={sharedStyles.input}
        />

        {error && (
          <Text style={[styles.errorText, { color: colors.error }]}>
            No se pudo conectar: {error}
          </Text>
        )}
        {noEncontrado && !error && (
          <Text style={[styles.errorText, { color: colors.error }]}>
            Paciente no encontrado
          </Text>
        )}

        <Button
          mode="contained"
          onPress={handleBuscar}
          disabled={!dni.trim() || loading}
          loading={loading}
        >
          Buscar Prácticas
        </Button>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  themeRow: {
    alignItems: 'flex-end',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: SPACING,
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: SPACING * 2,
  },
  errorText: {
    marginBottom: SPACING,
    textAlign: 'center',
  },
});

export default BuscarPacienteScreen;
