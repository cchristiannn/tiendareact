import { useEffect, useState } from 'react';
import styles from './EquipoListContainer.module.css';
import { EquipoList } from '../EquipoList/EquipoList';
import { Spinner } from '../../Comunes/Spinner/Spinner';
import { obtenerEquipo } from '../../../services/equipoService';

export function EquipoListContainer({ mensaje }) {
  const [equipo, setEquipo] = useState([]);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let activo = true;

    obtenerEquipo()
      .then((datos) => { if (activo) setEquipo(datos); })
      .catch((errorFirestore) => {
        console.error(errorFirestore);
        if (activo) setError(errorFirestore.message || 'No se pudo cargar la información del equipo.');
      })
      .finally(() => { if (activo) setCargando(false); });

    return () => { activo = false; };
  }, []);

  if (cargando) return <Spinner texto="Cargando equipo..." />;
  if (error) return <p className={styles.error} role="alert">Error: {error}</p>;
  if (equipo.length === 0) return <p className={styles.estado}>Todavía no hay integrantes cargados.</p>;

  return (
    <section className={styles.contenedor}>
      {mensaje && <h2 className={styles.titulo}>{mensaje}</h2>}
      <EquipoList equipo={equipo} />
    </section>
  );
}
