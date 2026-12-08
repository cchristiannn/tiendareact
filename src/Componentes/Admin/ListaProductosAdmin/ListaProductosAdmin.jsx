import styles from './ListaProductosAdmin.module.css';
import { formatearPrecio } from '../../../utils/validaciones';

function ListaProductosAdmin({ productos, alEditar, alEliminar, eliminandoId }) {
  if (productos.length === 0) return <p className={styles.vacio}>Todavía no hay productos cargados.</p>;

  return (
    <ul className={styles.lista}>
      {productos.map((producto) => (
        <li className={styles.fila} key={producto.id}>
          <img className={styles.foto} src={producto.urlImagen} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }} />
          <div className={styles.datos}>
            <strong className={styles.nombre}>{producto.nombre}</strong>
            <span className={styles.detalle}>
              {formatearPrecio(producto.precio)} · Stock: {producto.stock} · {producto.categoria}
              {producto.oferta && <span className={styles.etiqueta}>Oferta</span>}
            </span>
          </div>
          <div className={styles.acciones}>
            <button type="button" className="btn btn--secundario" onClick={() => alEditar(producto)}>Editar</button>
            <button type="button" className="btn btn--peligro" onClick={() => alEliminar(producto)} disabled={eliminandoId === producto.id}>
              {eliminandoId === producto.id ? 'Eliminando...' : 'Eliminar'}
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ListaProductosAdmin;
