import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

export interface PracticaMedica {
  id: number;
  fecha: string;
  medico: string;
  especialidad: string;
  diagnostico: string;
  estado: 'pendiente' | 'completada' | 'en_progreso';
  pacienteId: number;
  foto?: string;
}

export type HomeStackParamList = {
  BuscarPaciente: undefined;
  Home: { paciente: Paciente };
  AgregarPractica: { pacienteId: number };
  Details: { practica: PracticaMedica };
};

export type TabParamList = {
  HomeTab: undefined;
  ProfileTab: undefined;
};

export type Paciente = {
  id: number;
  nombre: string;
  dni: string;
  obraSocial: string;
};

export type Receta = {
  id: number;
  nombre_comercial: string;
  monodroga: string;
  cantidad: number;
  dosis: number;
  frecuencia: number;
};

export type BuscarPacienteScreenProps = NativeStackScreenProps<HomeStackParamList, 'BuscarPaciente'>;
export type HomeScreenProps = NativeStackScreenProps<HomeStackParamList, 'Home'>;
export type AgregarPracticaScreenProps = NativeStackScreenProps<HomeStackParamList, 'AgregarPractica'>;
export type DetailsScreenProps = NativeStackScreenProps<HomeStackParamList, 'Details'>;
export type NuevaPractica = Omit<PracticaMedica, 'id'>;
export type NuevaReceta = Omit<Receta, 'id'>;
export type TabScreenProps<T extends keyof TabParamList> = BottomTabScreenProps<TabParamList, T>;
