import { collection, doc, getDocs, writeBatch } from 'firebase/firestore';
import { db, MENSAJE_SIN_FIREBASE } from '../firebase/config';
import equipoInicial from '../data/equipoInicial.json';

const coleccion = () => {
  if (!db) throw new Error(MENSAJE_SIN_FIREBASE);
  return collection(db, 'equipo');
};


export async function obtenerEquipo() {
  const snapshot = await getDocs(coleccion());
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function cargarEquipoInicial() {
  const existentes = await getDocs(coleccion());
  if (!existentes.empty) throw new Error('La colección de equipo ya tiene datos.');
  const lote = writeBatch(db);
  equipoInicial.forEach((integrante) => lote.set(doc(coleccion()), integrante));
  await lote.commit();
  return equipoInicial.length;
}
