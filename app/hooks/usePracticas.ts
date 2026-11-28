import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { PracticaMedica } from '../types/navigation';

const usePracticas = (pacienteId: number) => {
  const [practicas, setPracticas] = useState<PracticaMedica[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    if (!pacienteId) {
      setPracticas([]);
      setError(null);
      setLoading(false);
      return;
    }

    if (!db) {
      setError('Falta configurar Firebase: completá el archivo .env');
      setLoading(false);
      return;
    }

    const consulta = query(collection(db, 'practicas'), where('pacienteId', '==', pacienteId));

    const slowTimer = setTimeout(() => {
      setOffline(true);
      setLoading(false);
    }, 8000);

    const unsubscribe = onSnapshot(
      consulta,
      { includeMetadataChanges: true },
      (snapshot) => {
        if (!snapshot.metadata.fromCache) {
          clearTimeout(slowTimer);
          setOffline(false);
        }

        const data = snapshot.docs.map((item) => item.data() as PracticaMedica);
        data.sort((a, b) => b.fecha.localeCompare(a.fecha));
        setPracticas(data);
        setError(null);
        setLoading(false);
      },
      (err) => {
        clearTimeout(slowTimer);
        setError(err.message);
        setLoading(false);
      }
    );

    return () => {
      clearTimeout(slowTimer);
      unsubscribe();
    };
  }, [pacienteId]);

  return { practicas, loading, error, offline };
};

export default usePracticas;
