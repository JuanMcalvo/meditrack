import React from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import { FAB, Text } from 'react-native-paper';
import { HomeScreenProps } from '../types/navigation';
import sharedStyles from '../styles/sharedStyles';
import ScreenWrapper from '../components/ScreenWrapper';
import PacienteDniCard from '../components/PacienteDniCard';
import PracticaCard from '../components/PracticaCard';
import { useTheme } from '../context/ThemeContext';
import usePracticas from '../hooks/usePracticas';
import { useExigirSecretario } from '../hooks/useExigirSecretario';

function HomeScreen({ navigation, route }: HomeScreenProps) {
  const { colors } = useTheme();
  const { paciente } = route.params;
  useExigirSecretario();
  const { practicas, loading, error, offline } = usePracticas(paciente.id);

  const renderContent = () => {
    if (loading && practicas.length === 0) {
      return (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.centered}>
          <Text style={[styles.errorText, { color: colors.error }]}>{error}</Text>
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
        ListHeaderComponent={
          offline ? (
            <Text style={[styles.errorText, { color: colors.error }]}>
              Sin conexión con Firebase. Las prácticas no se están confirmando en la nube.
            </Text>
          ) : null
        }
        ListEmptyComponent={
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            No hay prácticas registradas
          </Text>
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
        style={[sharedStyles.fab, { backgroundColor: colors.primary }]}
        onPress={() =>
          navigation.navigate('AgregarPractica', {
            pacienteId: paciente.id,
          })
        }
        color={colors.onPrimary}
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
