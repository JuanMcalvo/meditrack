import { collection, doc, getDocs, limit, query, setDoc } from 'firebase/firestore';
import { db } from '../../config/firebase';
import datos from '../../server/db.json';

let semillaIniciada = false;

export async function asegurarDatosIniciales() {
  if (!db || semillaIniciada) return;
  semillaIniciada = true;
  const firestore = db;

  const existentes = await getDocs(query(collection(firestore, 'pacientes'), limit(1)));
  if (!existentes.empty) return;

  await Promise.all(
    datos.pacientes.map((paciente) =>
      setDoc(doc(firestore, 'pacientes', String(paciente.id)), paciente)
    )
  );

  await Promise.all(
    datos.practicas.map((practica) =>
      setDoc(doc(firestore, 'practicas', String(practica.id)), practica)
    )
  );
}
