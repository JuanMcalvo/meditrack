import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import BuscarPacienteScreen from '../screens/BuscarPacienteScreen';
import SecretarioScreen from '../screens/SecretarioScreen';
import { useSecretario } from '../context/SecretarioContext';
import HomeScreen from '../screens/HomeScreen';
import AgregarPracticaScreen from '../screens/AgregarPracticaScreen';
import DetailsScreen from '../screens/DetailsScreen';
import { HomeStackParamList } from '../types/navigation';
import { useTheme } from '../context/ThemeContext';

const Stack = createNativeStackNavigator<HomeStackParamList>();

function HomeStack() {
  const { colors } = useTheme();
  const { nombre, isReady } = useSecretario();

  if (!isReady) return null;

  return (
    <Stack.Navigator
      key={nombre.trim() ? 'sesion' : 'login'}
      initialRouteName={nombre.trim() ? 'BuscarPaciente' : 'Secretario'}
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Stack.Screen name="Secretario" component={SecretarioScreen} />
      <Stack.Screen name="BuscarPaciente" component={BuscarPacienteScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="AgregarPractica" component={AgregarPracticaScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
    </Stack.Navigator>
  );
}

export default HomeStack;
