import { useCallback, useEffect, useState } from 'react';
import FormularioContainer from '../../Formulario/FormularioContainer/FormularioContainer';
import ListaProductosAdmin from '../ListaProductosAdmin/ListaProductosAdmin';
import { Spinner } from '../../Comunes/Spinner/Spinner';
import { cargarProductosIniciales, eliminarProducto, obtenerProductos } from '../../../services/productosService';
import styles from '../Admin.module.css';

function GestionProductos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [editando, setEditando] = useState(null);
  const [eliminandoId, setEliminandoId] = useState(null);
  const [aviso, setAviso] = useState('');

  const cargar = useCallback(async () => {
    try {
      setError('');
      setProductos(await obtenerProductos());
    } catch (e) {
      console.error(e);
      setError(e.message || 'No se pudieron obtener los productos.');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    cargar();
  }, [cargar]);

  const manejarEliminar = async (producto) => {
    if (!window.confirm(`¿Eliminar "${producto.nombre}"? Esta acción no se puede deshacer.`)) return;
    setEliminandoId(producto.id);
    setAviso('');
    try {
      await eliminarProducto(producto.id);
      if (editando?.id === producto.id) setEditando(null);
      setProductos((actuales) => actuales.filter((p) => p.id !== producto.id));
      setAviso(`"${producto.nombre}" fue eliminado.`);
    } catch (e) {
      console.error(e);
      setError(`No se pudo eliminar el producto: ${e.message}`);
    } finally {
      setEliminandoId(null);
    }
  };

  const manejarGuardado = async () => {
    setAviso('');
    await cargar();
    setEditando(null);
  };

  const manejarCargaInicial = async () => {
    setAviso('');
    try {
      const cantidad = await cargarProductosIniciales();
      setAviso(`Se cargaron ${cantidad} productos de ejemplo.`);
      await cargar();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className={styles.dosColumnas}>
      <section className={styles.columna} aria-labelledby="titulo-form">
        <h2 id="titulo-form" className={styles.subtitulo}>{editando ? `Editar: ${editando.nombre}` : 'Agregar producto'}</h2>
        <FormularioContainer
          key={editando?.id ?? 'nuevo'}
          productoEditando={editando}
          alGuardar={manejarGuardado}
          alCancelar={() => setEditando(null)}
        />
      </section>

      <section className={styles.columna} aria-labelledby="titulo-lista">
        <h2 id="titulo-lista" className={styles.subtitulo}>Lista de productos ({productos.length})</h2>
        {aviso && <p className="msg msg--exito" role="status">{aviso}</p>}
        {error && <p className="msg msg--error" role="alert">{error}</p>}
        {cargando ? <Spinner texto="Cargando productos..." /> : (
          <>
            <ListaProductosAdmin productos={productos} alEditar={setEditando} alEliminar={manejarEliminar} eliminandoId={eliminandoId} />
            {productos.length === 0 && !error && (
              <button type="button" className="btn btn--secundario" onClick={manejarCargaInicial}>Cargar productos de ejemplo</button>
            )}
          </>
        )}
      </section>
    </div>
  );
}

export default GestionProductos;
