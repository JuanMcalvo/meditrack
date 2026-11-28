import React, { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CameraView } from 'expo-camera';
import { TextInput, Button, SegmentedButtons, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AgregarPracticaScreenProps,
  NuevaPractica,
  PracticaMedica,
} from '../types/navigation';
import { useTheme } from '../context/ThemeContext';
import sharedStyles, { RADIUS, SPACING } from '../styles/sharedStyles';
import ScreenWrapper from '../components/ScreenWrapper';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../../config/firebase';
import useCamara from '../hooks/useCamara';

function AgregarPracticaScreen({
  navigation,
  route,
}: AgregarPracticaScreenProps) {
  const { colors } = useTheme();
  const { pacienteId } = route.params;
  const [medico, setMedico] = useState('');
  const [especialidad, setEspecialidad] = useState('');
  const [practicaRealizada, setPracticaRealizada] = useState('');
  const [diagnostico, setDiagnostico] = useState('');
  const [estado, setEstado] = useState<PracticaMedica['estado']>('pendiente');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {
    permission,
    requestPermission,
    cameraRef,
    fotoUri,
    facing,
    camaraAbierta,
    abrirCamara,
    cerrarCamara,
    tomarFoto,
    quitarFoto,
    toggleFacing,
    abrirAjustes,
  } = useCamara();

  const handleGuardar = async () => {
    const nuevaPractica: NuevaPractica = {
      pacienteId,
      fecha: new Date().toISOString().split('T')[0],
      medico: medico.trim(),
      especialidad: especialidad.trim(),
      practica: practicaRealizada.trim(),
      diagnostico: diagnostico.trim(),
      estado,
      ...(fotoUri ? { foto: fotoUri } : {}),
    };

    try {
      setSaving(true);
      setError(null);

      if (!db) {
        throw new Error('Falta configurar Firebase: completá el archivo .env');
      }

      await addDoc(collection(db, 'practicas'), {
        ...nuevaPractica,
        id: Date.now(),
      });

      navigation.goBack();
    } catch (error) {
      const mensaje =
        error instanceof Error ? error.message : 'Error desconocido';

      setError(mensaje);
    } finally {
      setSaving(false);
    }
  };

  const isFormValid =
    medico.trim() && especialidad.trim() && practicaRealizada.trim() && diagnostico.trim();
  const permisoDenegado = permission?.status === 'denied';

  if (camaraAbierta && permission?.granted) {
    return (
      <View style={styles.cameraScreen}>
        <CameraView style={styles.camera} facing={facing} ref={cameraRef} />
        <SafeAreaView style={styles.cameraOverlay} edges={['top', 'bottom']}>
          <Button mode="text" textColor={colors.onPrimary} onPress={cerrarCamara}>
            Cancelar
          </Button>
          <View style={styles.cameraControls}>
            <Button mode="text" onPress={toggleFacing} compact>
              <Ionicons name="camera-reverse" size={28} color={colors.onPrimary} />
            </Button>
            <Button mode="contained" onPress={tomarFoto} style={styles.captureButton}>
              Capturar
            </Button>
          </View>
        </SafeAreaView>
      </View>
    );
  }

  return (
    <ScreenWrapper title="Nueva Práctica" withScroll>
      <TextInput
        label="Médico"
        value={medico}
        onChangeText={setMedico}
        mode="outlined"
        style={sharedStyles.input}
        placeholder="Ej: Dra. Alma Quiroga"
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
        label="Práctica"
        value={practicaRealizada}
        onChangeText={setPracticaRealizada}
        mode="outlined"
        style={sharedStyles.input}
        placeholder="Ej: Electrocardiograma"
      />

      <TextInput
        label="Diagnóstico"
        value={diagnostico}
        onChangeText={setDiagnostico}
        mode="outlined"
        style={sharedStyles.input}
        placeholder="Ej: I20.9 Angina de pecho, no especificada"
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

      <Text style={[styles.sectionTitle, { color: colors.text }]}>Documentación</Text>

      {fotoUri ? (
        <>
          <Image source={{ uri: fotoUri }} style={styles.preview} />
          <Button mode="outlined" onPress={quitarFoto} style={sharedStyles.button}>
            Quitar foto
          </Button>
          <Button mode="text" onPress={abrirCamara} style={sharedStyles.button}>
            Tomar otra
          </Button>
        </>
      ) : (
        <>
          <Button
            mode="outlined"
            icon="camera"
            onPress={abrirCamara}
            style={sharedStyles.button}
          >
            Tomar foto
          </Button>
          {permisoDenegado && (
            <View style={styles.permissionBox}>
              <Text style={[styles.permissionText, { color: colors.textSecondary }]}>
                Necesitamos la cámara para adjuntar el estudio. Podés guardar la práctica
                igual, sin foto.
              </Text>
              {permission?.canAskAgain ? (
                <Button mode="text" onPress={requestPermission}>
                  Solicitar permiso
                </Button>
              ) : (
                <Button mode="text" onPress={abrirAjustes}>
                  Abrir ajustes
                </Button>
              )}
            </View>
          )}
        </>
      )}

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
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: SPACING / 2,
  },
  preview: {
    width: '100%',
    height: 220,
    borderRadius: RADIUS,
    marginBottom: SPACING / 2,
  },
  permissionBox: {
    marginTop: SPACING / 2,
    marginBottom: SPACING,
  },
  permissionText: {
    textAlign: 'center',
    marginBottom: SPACING / 2,
  },
  errorText: {
    textAlign: 'center',
    marginBottom: SPACING / 2,
  },
  cameraScreen: {
    flex: 1,
    backgroundColor: 'black',
  },
  camera: {
    flex: 1,
  },
  cameraOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
  },
  cameraControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: SPACING,
  },
  captureButton: {
    minWidth: 140,
  },
});

export default AgregarPracticaScreen;
