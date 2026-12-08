import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCarrito } from '../context/useCarrito';
import { useAuth } from '../context/useAuth';
import { descontarStock } from '../services/productosService';
import { formatearPrecio } from '../utils/validaciones';
import styles from './Carrito.module.css';

function Carrito() {
  const {
    items, cupon, subtotal, montoDescuento, total, agregar, restar, eliminar, vaciar, aplicarCupon, quitarCupon,
  } = useCarrito();
  const { estaLogueado } = useAuth();
  const navigate = useNavigate();
  const [codigo, setCodigo] = useState('');
  const [aplicando, setAplicando] = useState(false);
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });
  const [compraRealizada, setCompraRealizada] = useState(false);
  const [comprando, setComprando] = useState(false);

  const manejarCupon = async (evento) => {
    evento.preventDefault();
    if (!codigo.trim()) return setMensaje({ texto: 'Ingresá un código de cupón.', tipo: 'error' });
    setAplicando(true);
    try {
      await aplicarCupon(codigo);
      setMensaje({ texto: 'Cupón aplicado.', tipo: 'exito' });
      setCodigo('');
    } catch (error) {
      setMensaje({ texto: error.message, tipo: 'error' });
    } finally {
      setAplicando(false);
    }
  };

  const manejarAgregar = (item) => {
    const { ok, mensaje: texto } = agregar(item);
    if (!ok) setMensaje({ texto, tipo: 'error' });
  };

  const finalizarCompra = async () => {
    if (!estaLogueado) return navigate('/login', { state: { desde: '/carrito' } });
    setMensaje({ texto: '', tipo: '' });
    setComprando(true);
    try {
      await descontarStock(items);
      vaciar();
      setCompraRealizada(true);
    } catch (error) {
      console.error(error);
      setMensaje({ texto: `No se pudo completar la compra: ${error.message}`, tipo: 'error' });
    } finally {
      setComprando(false);
    }
  };

  if (compraRealizada) {
    return (
      <section className="pagina pagina--centrada">
        <h1 className="pagina__titulo">¡Gracias por tu compra!</h1>
        <p className="pagina__texto">Tu pedido fue registrado correctamente.</p>
        <Link className="btn btn--primario" to="/productos">Seguir comprando</Link>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="pagina pagina--centrada">
        <h1 className="pagina__titulo">Tu carrito está vacío</h1>
        <p className="pagina__texto">Agregá productos desde el catálogo para verlos acá.</p>
        <Link className="btn btn--primario" to="/productos">Ver productos</Link>
      </section>
    );
  }

  return (
    <section className="pagina">
      <h1 className="pagina__titulo">Tu carrito</h1>
      <div className={styles.layout}>
        <ul className={styles.lista}>
          {items.map((item) => (
            <li className={styles.item} key={item.id}>
              <img className={styles.foto} src={item.urlImagen} alt={item.nombre} />
              <div className={styles.datos}>
                <strong>{item.nombre}</strong>
                <span className={styles.precio}>{formatearPrecio(item.precio)} c/u</span>
              </div>
              <div className={styles.cantidad} aria-label={`Cantidad de ${item.nombre}`}>
                <button type="button" className={styles.paso} onClick={() => restar(item.id)} aria-label="Quitar una unidad">−</button>
                <span>{item.cantidad}</span>
                <button type="button" className={styles.paso} onClick={() => manejarAgregar(item)} disabled={item.cantidad >= item.stock} aria-label="Agregar una unidad">+</button>
              </div>
              <strong className={styles.subtotalItem}>{formatearPrecio(item.precio * item.cantidad)}</strong>
              <button type="button" className="btn btn--peligro" onClick={() => eliminar(item.id)}>Eliminar</button>
            </li>
          ))}
        </ul>

        <aside className={styles.resumen}>
          <h2 className={styles.resumenTitulo}>Resumen</h2>
          <p className={styles.linea}><span>Subtotal</span><span>{formatearPrecio(subtotal)}</span></p>
          {cupon && (
            <p className={`${styles.linea} ${styles.descuento}`}>
              <span>Cupón {cupon.codigo} (−{cupon.descuento}%)</span><span>−{formatearPrecio(montoDescuento)}</span>
            </p>
          )}
          <p className={`${styles.linea} ${styles.total}`}><span>Total</span><span>{formatearPrecio(total)}</span></p>

          {cupon ? (
            <button type="button" className="btn btn--secundario btn--ancho" onClick={quitarCupon}>Quitar cupón</button>
          ) : estaLogueado ? (
            <form className={styles.cupon} onSubmit={manejarCupon}>
              <label htmlFor="cupon" className={styles.etiqueta}>¿Tenés un cupón?</label>
              <div className={styles.cuponFila}>
                <input id="cupon" type="text" value={codigo} onChange={(e) => setCodigo(e.target.value)} placeholder="Código" />
                <button type="submit" className="btn btn--secundario" disabled={aplicando}>{aplicando ? '...' : 'Aplicar'}</button>
              </div>
            </form>
          ) : (
            <p className={styles.nota}><Link to="/login" state={{ desde: '/carrito' }}>Iniciá sesión</Link> para usar un cupón.</p>
          )}
          {mensaje.texto && <p className={`msg msg--${mensaje.tipo}`} role="status">{mensaje.texto}</p>}

          <button type="button" className="btn btn--primario btn--ancho" onClick={finalizarCompra} disabled={comprando}>{comprando ? 'Procesando...' : 'Finalizar compra'}</button>
          <button type="button" className="btn btn--fantasma btn--ancho" onClick={vaciar}>Vaciar carrito</button>
        </aside>
      </div>
    </section>
  );
}

export default Carrito;