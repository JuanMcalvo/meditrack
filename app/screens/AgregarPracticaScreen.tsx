import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { TextInput, Button, SegmentedButtons, Text } from 'react-native-paper';
import {
  AgregarPracticaScreenProps,
  NuevaPractica,
  PracticaMedica,
} from '../types/navigation';
import { useTheme } from '../context/ThemeContext';
import sharedStyles, { SPACING } from '../styles/sharedStyles';
import ScreenWrapper from '../components/ScreenWrapper';
import { PRACTICAS_URL } from '../constants/api';

function AgregarPracticaScreen({
  navigation,
  route,
}: AgregarPracticaScreenProps) {
  const { colors } = useTheme();
  const { pacienteId } = route.params;
  const [medico, setMedico] = useState('');
  const [especialidad, setEspecialidad] = useState('');
  const [diagnostico, setDiagnostico] = useState('');
  const [estado, setEstado] = useState<PracticaMedica['estado']>('pendiente');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGuardar = async () => {
    const nuevaPractica: NuevaPractica = {
      pacienteId,
      fecha: new Date().toISOString().split('T')[0],
      medico: medico.trim(),
      especialidad: especialidad.trim(),
      diagnostico: diagnostico.trim(),
      estado,
    };

    try {
      setSaving(true);
      setError(null);

      const response = await fetch(PRACTICAS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(nuevaPractica),
      });

      if (!response.ok) {
        throw new Error('Error al guardar la práctica');
      }

      navigation.goBack();
    } catch (error) {
      const mensaje =
        error instanceof Error ? error.message : 'Error desconocido';

      setError(mensaje);
    } finally {
      setSaving(false);
    }
  };

  const isFormValid = medico.trim() && especialidad.trim() && diagnostico.trim();

  return (
    <ScreenWrapper title="Nueva Práctica">
      <TextInput
        label="Médico"
        value={medico}
        onChangeText={setMedico}
        mode="outlined"
        style={sharedStyles.input}
        placeholder="Ej: Dr. García"
      />

      <TextInput
        label="Especialidad"
        value={especialidad}
        onChangeText={setEspecialidad}
        mode="outlined"
        style={sharedStyles.input}
        placeholder="Ej: Cardiología"
      />

      <TextInput
        label="Diagnóstico"
        value={diagnostico}
        onChangeText={setDiagnostico}
        mode="outlined"
        style={sharedStyles.input}
        placeholder="Ej: Electrocardiograma de rutina"
      />

      <SegmentedButtons
        value={estado}
        onValueChange={(value) => setEstado(value as PracticaMedica['estado'])}
        buttons={[
          { value: 'pendiente', label: 'Pendiente' },
          { value: 'en_progreso', label: 'En Progreso' },
          { value: 'completada', label: 'Completada' },
        ]}
        style={styles.segmented}
      />

      {error && <Text style={[styles.errorText, { color: colors.error }]}>{error}</Text>}

      <Button
        mode="contained"
        onPress={handleGuardar}
        disabled={!isFormValid || saving}
        loading={saving}
        style={sharedStyles.button}
      >
        Guardar Práctica
      </Button>

      <Button
        mode="outlined"
        onPress={() => navigation.goBack()}
        disabled={saving}
        style={sharedStyles.button}
      >
        Cancelar
      </Button>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  segmented: {
    marginBottom: SPACING,
  },
  errorText: {
    textAlign: 'center',
    marginBottom: SPACING / 2,
  },
});

export default AgregarPracticaScreen;
