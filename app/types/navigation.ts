import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

export interface PracticaMedica {
  id: number;
  fecha: string;
  medico: string;
  especialidad: string;
  diagnostico: string;
  estado: 'pendiente' | 'completada' | 'en_progreso';
}

export type HomeStackParamList = {
  Home: undefined;
  AgregarPractica: undefined;
  Details: { practica: PracticaMedica };
};

export type TabParamList = {
  HomeTab: undefined;
  ProfileTab: undefined;
};

export type HomeScreenProps = NativeStackScreenProps<HomeStackParamList, 'Home'>;
export type AgregarPracticaScreenProps = NativeStackScreenProps<HomeStackParamList, 'AgregarPractica'>;
export type DetailsScreenProps = NativeStackScreenProps<HomeStackParamList, 'Details'>;
export type TabScreenProps<T extends keyof TabParamList> = BottomTabScreenProps<TabParamList, T>;
