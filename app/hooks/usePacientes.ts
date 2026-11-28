import { useCallback, useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { Paciente } from '../types/navigation';
import { asegurarDatosIniciales } from './seedFirestore';

const usePacientes = () => {
  const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const cargarPacientes = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      if (!db) {
        throw new Error('Falta configurar Firebase: completá el archivo .env');
      }

      await asegurarDatosIniciales();

      const snapshot = await getDocs(collection(db, 'pacientes'));
      const lista = snapshot.docs.map((item) => item.data() as Paciente);
      lista.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
      setPacientes(lista);
    } catch (error) {
      const mensaje = error instanceof Error ? error.message : 'Error desconocido';
      setError(mensaje);
      setPacientes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarPacientes();
  }, [cargarPacientes]);

  return { pacientes, error, loading, cargarPacientes };
};

export default usePacientes;
