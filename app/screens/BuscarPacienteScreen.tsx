import React, { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import { Button, Card, Text, TextInput } from 'react-native-paper';
import ScreenWrapper from '../components/ScreenWrapper';
import { usePaciente } from '../context/PacienteContext';
import { useSecretario } from '../context/SecretarioContext';
import { useTheme } from '../context/ThemeContext';
import usePacientes from '../hooks/usePacientes';
import { useExigirSecretario } from '../hooks/useExigirSecretario';
import sharedStyles, { SPACING } from '../styles/sharedStyles';
import { BuscarPacienteScreenProps, Paciente } from '../types/navigation';

function BuscarPacienteScreen({ navigation }: BuscarPacienteScreenProps) {
  const { theme, colors, toggleTheme } = useTheme();
  const { setPaciente } = usePaciente();
  const { nombre } = useSecretario();
  useExigirSecretario();
  const { pacientes, loading, error } = usePacientes();
  const [dni, setDni] = useState('');

  const visibles = useMemo(() => {
    const filtro = dni.trim();
    if (!filtro) return pacientes;
    return pacientes.filter((paciente) => paciente.dni.includes(filtro));
  }, [pacientes, dni]);

  const abrirPaciente = (paciente: Paciente) => {
    setPaciente(paciente);
    navigation.replace('Home', { paciente });
  };

  return (
    <ScreenWrapper title="MediTrack">
      <Card style={[styles.headerCard, { backgroundColor: colors.primary }]}>
        <Card.Content>
          <View style={styles.header}>
            <Text variant="titleMedium" style={{ color: colors.onPrimary }}>
              Secretario
            </Text>
            <Button compact textColor={colors.onPrimary} onPress={toggleTheme}>
              {theme === 'light' ? '🌙' : '☀️'}
            </Button>
          </View>
          <Text variant="headlineSmall" style={[styles.nombre, { color: colors.onPrimary }]}>
            {nombre}
          </Text>
        </Card.Content>
      </Card>

      <TextInput
        label="Buscar por DNI"
        value={dni}
        onChangeText={setDni}
        keyboardType="numeric"
        mode="outlined"
        style={[sharedStyles.input, { backgroundColor: colors.inputBackground }]}
        textColor={colors.inputText}
        outlineColor={colors.inputBorder}
        activeOutlineColor={colors.primary}
      />

      {error ? (
        <Text style={[styles.message, { color: colors.error }]}>No se pudo conectar: {error}</Text>
      ) : null}

      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={styles.loader} />
      ) : (
        <FlatList
          data={visibles}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          style={styles.list}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <Text style={[styles.message, { color: colors.textSecondary }]}>
              {dni.trim() ? 'Ningún paciente coincide con ese DNI' : 'No hay pacientes cargados'}
            </Text>
          }
          renderItem={({ item }) => (
            <Card
              style={[sharedStyles.card, { backgroundColor: colors.card }]}
              onPress={() => abrirPaciente(item)}
            >
              <Card.Content>
                <Text style={[styles.patientName, { color: colors.text }]}>{item.nombre}</Text>
                <Text variant="bodyMedium" style={[styles.detail, { color: colors.textSecondary }]}>
                  DNI {item.dni}
                </Text>
                <Text variant="bodySmall" style={{ color: colors.textSecondary }}>
                  {item.obraSocial}
                </Text>
              </Card.Content>
            </Card>
          )}
        />
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  headerCard: {
    marginBottom: SPACING,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nombre: {
    fontWeight: 'bold',
  },
  message: {
    textAlign: 'center',
    marginBottom: SPACING,
  },
  loader: {
    marginTop: SPACING * 2,
  },
  list: {
    flex: 1,
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: SPACING,
  },
  patientName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  detail: {
    marginBottom: 4,
  },
});

export default BuscarPacienteScreen;
