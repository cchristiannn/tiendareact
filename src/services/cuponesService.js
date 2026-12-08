import { collection, deleteDoc, doc, getDoc, getDocs, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, MENSAJE_SIN_FIREBASE } from '../firebase/config';

const verificarDb = () => {
  if (!db) throw new Error(MENSAJE_SIN_FIREBASE);
};

export async function obtenerCupones() {
  verificarDb();
  const snapshot = await getDocs(collection(db, 'cupones'));
  return snapshot.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => a.codigo.localeCompare(b.codigo));
}


export async function crearCupon({ codigo, descuento }) {
  verificarDb();
  const id = codigo.trim().toUpperCase();
  const referencia = doc(db, 'cupones', id);
  if ((await getDoc(referencia)).exists()) throw new Error(`El cupón ${id} ya existe.`);
  await setDoc(referencia, { codigo: id, descuento: Number(descuento), creado: serverTimestamp() });
}


export async function eliminarCupon(id) {
  verificarDb();
  await deleteDoc(doc(db, 'cupones', id));
}


export async function buscarCupon(codigo) {
  verificarDb();
  const snapshot = await getDoc(doc(db, 'cupones', codigo.trim().toUpperCase()));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}