import {
  addDoc, collection, deleteDoc, doc, getDocs, query, runTransaction, updateDoc, where, writeBatch,
} from 'firebase/firestore';
import { db, MENSAJE_SIN_FIREBASE } from '../firebase/config';
import productosIniciales from '../data/productosIniciales.json';

const coleccion = () => {
  if (!db) throw new Error(MENSAJE_SIN_FIREBASE);
  return collection(db, 'productos');
};

const aProducto = (documento) => ({ id: documento.id, ...documento.data() });

const normalizar = (datos) => ({
  nombre: datos.nombre.trim(),
  precio: Number(datos.precio),
  stock: Number(datos.stock),
  categoria: datos.categoria.trim(),
  urlImagen: datos.urlImagen.trim(),
  oferta: Boolean(datos.oferta),
});


export async function obtenerProductos() {
  const snapshot = await getDocs(coleccion());
  return snapshot.docs.map(aProducto);
}


export async function obtenerOfertas() {
  const snapshot = await getDocs(query(coleccion(), where('oferta', '==', true)));
  return snapshot.docs.map(aProducto);
}


export async function crearProducto(datos) {
  const referencia = await addDoc(coleccion(), normalizar(datos));
  return referencia.id;
}


export async function actualizarProducto(id, datos) {
  coleccion();
  await updateDoc(doc(db, 'productos', id), normalizar(datos));
}

export async function eliminarProducto(id) {
  coleccion();
  await deleteDoc(doc(db, 'productos', id));
}


export async function descontarStock(items) {
  coleccion();
  await runTransaction(db, async (transaccion) => {
    const referencias = items.map((item) => doc(db, 'productos', item.id));
    const snapshots = await Promise.all(referencias.map((ref) => transaccion.get(ref)));

    snapshots.forEach((snap, i) => {
      if (!snap.exists()) throw new Error(`"${items[i].nombre}" ya no está disponible.`);
      if (snap.data().stock < items[i].cantidad) {
        throw new Error(`No hay stock suficiente de "${items[i].nombre}" (quedan ${snap.data().stock}).`);
      }
    });

    snapshots.forEach((snap, i) => {
      transaccion.update(referencias[i], { stock: snap.data().stock - items[i].cantidad });
    });
  });
}

export async function cargarProductosIniciales() {
  const existentes = await getDocs(coleccion());
  if (!existentes.empty) throw new Error('La colección de productos ya tiene datos.');
  const lote = writeBatch(db);
  productosIniciales.forEach((producto) => lote.set(doc(coleccion()), producto));
  await lote.commit();
  return productosIniciales.length;
}