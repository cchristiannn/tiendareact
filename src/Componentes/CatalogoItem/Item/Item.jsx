import { useState } from 'react';
import styles from './Item.module.css';
import { useCarrito } from '../../../context/useCarrito';
import { formatearPrecio } from '../../../utils/validaciones';

const IMAGEN_RESPALDO = 'https://placehold.co/600x400/111827/e5e7eb?text=TiendaReact';

export function Item({ id, nombre, precio, stock, urlImagen, categoria, oferta }) {
  const { agregar, items } = useCarrito();
  const [aviso, setAviso] = useState({ texto: '', ok: true });

  const cantidadEnCarrito = items.find((item) => item.id === id)?.cantidad ?? 0;
  const sinStock = stock <= 0;

  const manejarAgregar = () => {
    const { ok, mensaje } = agregar({ id, nombre, precio, stock, urlImagen });
    setAviso({ texto: mensaje, ok });
  };

  return (
    <article className={styles.card}>
      <div className={styles.imagenContenedor}>
        <img
          src={urlImagen}
          alt={nombre}
          className={styles.imagen}
          loading="lazy"
          onError={(evento) => {
            evento.currentTarget.onerror = null;
            evento.currentTarget.src = IMAGEN_RESPALDO;
          }}
        />
        {categoria && <span className={styles.categoria}>{categoria}</span>}
        {oferta && <span className={styles.oferta}>Oferta</span>}
      </div>
      <div className={styles.info}>
        <h3 className={styles.nombre}>{nombre}</h3>
        <p className={styles.precio}>{formatearPrecio(precio)}</p>
        <p className={styles.stock}>{sinStock ? 'Sin stock' : `${stock} unidades disponibles`}</p>
        <button
          className={styles.btnComprar}
          type="button"
          onClick={manejarAgregar}
          disabled={sinStock || cantidadEnCarrito >= stock}
        >
          {sinStock ? 'Sin stock' : cantidadEnCarrito >= stock ? 'Máximo en carrito' : 'Agregar al carrito'}
        </button>
        {aviso.texto && (
          <p className={aviso.ok ? styles.avisoOk : styles.avisoError} role="status">{aviso.texto}</p>
        )}
      </div>
    </article>
  );
}
