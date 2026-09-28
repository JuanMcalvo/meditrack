import React, { useCallback } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Button, FAB, Text } from 'react-native-paper';
import { HomeScreenProps } from '../types/navigation';
import sharedStyles from '../styles/sharedStyles';
import ScreenWrapper from '../components/ScreenWrapper';
import PacienteDniCard from '../components/PacienteDniCard';
import PracticaCard from '../components/PracticaCard';
import usePracticas from '../hooks/usePracticas';

function HomeScreen({ navigation, route }: HomeScreenProps) {
  const { paciente } = route.params;
  const { practicas, loading, error, getPracticas } = usePracticas(paciente.id);

  useFocusEffect(
    useCallback(() => {
      getPracticas();
    }, [getPracticas])
  );

  const renderContent = () => {
    if (loading && practicas.length === 0) {
      return (
        <View style={styles.centered}>
          <ActivityIndicator size="large" />
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.centered}>
          <Text style={styles.errorText}>{error}</Text>
          <Button mode="outlined" onPress={getPracticas}>
            Reintentar
          </Button>
        </View>
      );
    }

    return (
      <FlatList
        data={practicas}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <PracticaCard practica={item} />}
        contentContainerStyle={styles.listContent}
        refreshing={loading}
        onRefresh={getPracticas}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No hay prácticas registradas</Text>
        }
      />
    );
  };

  return (
    <ScreenWrapper title="MediTrack">
      <View style={styles.body}>
        <PacienteDniCard />
        {renderContent()}
      </View>
      <FAB
        icon="plus"
        style={sharedStyles.fab}
        onPress={() =>
          navigation.navigate('AgregarPractica', {
            pacienteId: paciente.id,
          })
        }
        color="white"
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: 80,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 32,
  },
  errorText: {
    textAlign: 'center',
    marginBottom: 16,
  },
});

export default HomeScreen;
