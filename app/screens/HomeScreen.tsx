import React, { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Card, Text, TextInput, Button, FAB, Badge } from 'react-native-paper';
import { HomeScreenProps, PracticaMedica } from '../types/navigation';
import sharedStyles, { COLORS, SPACING } from '../styles/sharedStyles';
import ScreenWrapper from '../components/ScreenWrapper';

const PRACTICAS_MOCK: PracticaMedica[] = [
  {
    id: 1,
    fecha: '2026-09-15',
    medico: 'Dr. García',
    especialidad: 'Cardiología',
    diagnostico: 'Electrocardiograma de rutina',
    estado: 'completada',
  },
  {
    id: 2,
    fecha: '2026-09-18',
    medico: 'Dra. López',
    especialidad: 'Análisis Clínicos',
    diagnostico: 'Análisis de sangre completo',
    estado: 'pendiente',
  },
  {
    id: 3,
    fecha: '2026-09-20',
    medico: 'Dr. Martínez',
    especialidad: 'Radiología',
    diagnostico: 'Radiografía de tórax',
    estado: 'en_progreso',
  },
];

function HomeScreen({ navigation }: HomeScreenProps) {
  const [dni, setDni] = useState('');
  const [dniIngresado, setDniIngresado] = useState('');
  const [practicas, setPracticas] = useState<PracticaMedica[]>(PRACTICAS_MOCK);

  const handleBuscar = () => {
    if (dni.trim()) {
      setDniIngresado(dni.trim());
    }
  };

  const getEstadoColor = (estado: PracticaMedica['estado']) => {
    switch (estado) {
      case 'completada':
        return COLORS.secondary;
      case 'pendiente':
        return '#FFA000';
      case 'en_progreso':
        return COLORS.primary;
      default:
        return 'gray';
    }
  };

  const getEstadoLabel = (estado: PracticaMedica['estado']) => {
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
  };

  const renderItem = ({ item }: { item: PracticaMedica }) => (
    <Card
      style={sharedStyles.card}
      onPress={() => navigation.navigate('Details', { practica: item })}
    >
      <Card.Content>
        <View style={styles.cardHeader}>
          <Text style={styles.itemTitle}>{item.especialidad}</Text>
          <Badge style={[styles.badge, { backgroundColor: getEstadoColor(item.estado) }]}>
            {getEstadoLabel(item.estado)}
          </Badge>
        </View>
        <Text variant="bodyMedium" style={styles.itemDoctor}>{item.medico}</Text>
        <Text variant="bodySmall" style={styles.itemDiagnostico}>{item.diagnostico}</Text>
        <Text variant="bodySmall" style={styles.itemFecha}>Fecha: {item.fecha}</Text>
      </Card.Content>
    </Card>
  );

  return (
    <ScreenWrapper title="MediTrack">
      {!dniIngresado ? (
        <View style={styles.loginContainer}>
          <Text style={styles.welcomeText}>Ingrese el DNI del paciente</Text>
          <TextInput
            label="Número de DNI"
            value={dni}
            onChangeText={setDni}
            keyboardType="numeric"
            mode="outlined"
            style={sharedStyles.input}
          />
          <Button
            mode="contained"
            onPress={handleBuscar}
            disabled={!dni.trim()}
            buttonColor={COLORS.primary}
          >
            Buscar Prácticas
          </Button>
        </View>
      ) : (
        <>
          <Card style={styles.dniCard}>
            <Card.Content>
              <Text variant="titleMedium" style={styles.dniLabel}>Paciente DNI:</Text>
              <Text variant="headlineSmall" style={styles.dniValue}>{dniIngresado}</Text>
            </Card.Content>
          </Card>

          <FlatList
            data={practicas}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
          />

          <FAB
            icon="plus"
            style={sharedStyles.fab}
            onPress={() => navigation.navigate('AgregarPractica')}
            color="white"
          />
        </>
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: SPACING,
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: SPACING * 2,
    color: COLORS.text,
  },
  dniCard: {
    marginBottom: SPACING,
    backgroundColor: COLORS.primary,
  },
  dniLabel: {
    color: 'rgba(255,255,255,0.8)',
  },
  dniValue: {
    color: 'white',
    fontWeight: 'bold',
  },
  listContent: {
    paddingBottom: 80,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  badge: {
    borderRadius: 4,
  },
  itemDoctor: {
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  itemDiagnostico: {
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  itemFecha: {
    color: COLORS.textSecondary,
  },
});

export default HomeScreen;
