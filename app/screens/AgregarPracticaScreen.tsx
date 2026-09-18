import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { TextInput, Button, SegmentedButtons } from 'react-native-paper';
import { AgregarPracticaScreenProps, PracticaMedica } from '../types/navigation';
import sharedStyles, { COLORS, SPACING } from '../styles/sharedStyles';
import ScreenWrapper from '../components/ScreenWrapper';

function AgregarPracticaScreen({ navigation }: AgregarPracticaScreenProps) {
  const [medico, setMedico] = useState('');
  const [especialidad, setEspecialidad] = useState('');
  const [diagnostico, setDiagnostico] = useState('');
  const [estado, setEstado] = useState<PracticaMedica['estado']>('pendiente');

  const handleGuardar = () => {
    const nuevaPractica: PracticaMedica = {
      id: Date.now(),
      fecha: new Date().toISOString().split('T')[0],
      medico,
      especialidad,
      diagnostico,
      estado,
    };

    // En una app real, aquí se guardarían los datos
    console.log('Nueva práctica:', nuevaPractica);
    navigation.goBack();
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

      <Button
        mode="contained"
        onPress={handleGuardar}
        disabled={!isFormValid}
        buttonColor={COLORS.primary}
        style={sharedStyles.button}
      >
        Guardar Práctica
      </Button>

      <Button
        mode="outlined"
        onPress={() => navigation.goBack()}
        textColor={COLORS.primary}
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
});

export default AgregarPracticaScreen;
