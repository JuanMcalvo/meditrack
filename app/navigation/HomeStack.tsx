import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import BuscarPacienteScreen from '../screens/BuscarPacienteScreen';
import HomeScreen from '../screens/HomeScreen';
import AgregarPracticaScreen from '../screens/AgregarPracticaScreen';
import DetailsScreen from '../screens/DetailsScreen';
import { HomeStackParamList } from '../types/navigation';
import { COLORS } from '../styles/sharedStyles';

const Stack = createNativeStackNavigator<HomeStackParamList>();

function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: COLORS.background,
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
