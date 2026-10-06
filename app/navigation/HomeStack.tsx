import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import BuscarPacienteScreen from '../screens/BuscarPacienteScreen';
import HomeScreen from '../screens/HomeScreen';
import AgregarPracticaScreen from '../screens/AgregarPracticaScreen';
import DetailsScreen from '../screens/DetailsScreen';
import { HomeStackParamList } from '../types/navigation';
import { useTheme } from '../context/ThemeContext';

const Stack = createNativeStackNavigator<HomeStackParamList>();

function HomeStack() {
  const { colors } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Stack.Screen name="BuscarPaciente" component={BuscarPacienteScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="AgregarPractica" component={AgregarPracticaScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
    </Stack.Navigator>
  );
}

export default HomeStack;
