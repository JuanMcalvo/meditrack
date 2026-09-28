import { Platform } from "react-native";
const BASE_URL = 
process.env.EXPO_PUBLIC_API_URL ?? 
(
    Platform.OS === 'android' ? 
    'http://10.0.2.2:3001' : 'http://localhost:3001'
);

export const PRACTICAS_URL = `${BASE_URL}/practicas`;
export const PACIENTES_URL = `${BASE_URL}/pacientes`;