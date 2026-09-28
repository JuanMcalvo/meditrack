import { useState } from 'react';
import { Paciente } from '../types/navigation';
import { PACIENTES_URL } from '../constants/api';

const useBuscarPaciente = () => {
  const [paciente, setPaciente] = useState<Paciente | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const buscarPaciente = async (dni: string): Promise<Paciente | null> => {
    try {
      setLoading(true);
      setError(null);
      setPaciente(null);

      const response = await fetch(
        `${PACIENTES_URL}?dni=${encodeURIComponent(dni)}`
      );

      if (!response.ok) {
        throw new Error('Error al buscar el paciente');
      }

      const data: Paciente[] = await response.json();
      const pacienteEncontrado = data[0] ?? null;

      setPaciente(pacienteEncontrado);
      return pacienteEncontrado;
    } catch (error) {
      const mensaje =
        error instanceof Error ? error.message : 'Error desconocido';

      setError(mensaje);
      setPaciente(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { paciente, error, loading, buscarPaciente };
};

export default useBuscarPaciente;