import { useCallback, useState } from 'react';
import { PRACTICAS_URL } from '../constants/api';
import { PracticaMedica } from '../types/navigation';

const usePracticas = (pacienteId: number) => {
  const [practicas, setPracticas] = useState<PracticaMedica[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getPracticas = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        `${PRACTICAS_URL}?pacienteId=${pacienteId}`
      );

      if (!response.ok) {
        throw new Error('Error al obtener las prácticas');
      }

      const data: PracticaMedica[] = await response.json();
      setPracticas(data);
    } catch (error) {
      const mensaje =
        error instanceof Error ? error.message : 'Error desconocido';

      setError(mensaje);
    } finally {
      setLoading(false);
    }
  }, [pacienteId]);

  return { practicas, loading, error, getPracticas };
};

export default usePracticas;
