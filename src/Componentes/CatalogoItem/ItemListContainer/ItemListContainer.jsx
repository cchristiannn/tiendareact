import { useEffect, useState } from 'react';
import styles from './ItemListContainer.module.css';
import { ItemList } from '../ItemList/ItemList';
import { Spinner } from '../../Comunes/Spinner/Spinner';
import { obtenerOfertas, obtenerProductos } from '../../../services/productosService';

export function ItemListContainer({ mensaje, soloOfertas = false }) {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let activo = true;

    (soloOfertas ? obtenerOfertas() : obtenerProductos())
      .then((datos) => { if (activo) setProductos(datos); })
      .catch((errorFirestore) => {
        console.error(errorFirestore);
        if (activo) setError(errorFirestore.message || 'No se pudo cargar el catálogo.');
      })
      .finally(() => { if (activo) setCargando(false); });

    return () => { activo = false; };
  }, [soloOfertas]);

  return (
    <section className={styles.contenedor}>
      <div className={styles.encabezado}>
        <h2 className={styles.titulo}>{mensaje}</h2>
      </div>
      {cargando && <Spinner texto="Cargando productos..." />}
      {!cargando && error && <p className={styles.error} role="alert">Error: {error}</p>}
      {!cargando && !error && productos.length === 0 && (
        <p className={styles.estado}>
          {soloOfertas ? 'No hay productos en oferta por el momento.' : 'Todavía no hay productos para mostrar.'}
        </p>
      )}
      {!cargando && !error && productos.length > 0 && <ItemList productos={productos} />}
    </section>
  );
}
