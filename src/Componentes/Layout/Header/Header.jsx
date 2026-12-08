import { Link, NavLink } from 'react-router-dom';
import styles from './Header.module.css';
import { useAuth } from '../../../context/useAuth';
import { useCarrito } from '../../../context/useCarrito';

const claseLink = ({ isActive }) => `${styles.link} ${isActive ? styles.activo : ''}`;

function Header() {
  const { estaLogueado, esAdmin, usuario, logout } = useAuth();
  const { cantidadTotal } = useCarrito();

  return (
    <header className={styles.header}>
      <Link className={styles.marca} to="/" aria-label="TiendaReact, inicio">
        <span className={styles.icono}>TR</span>
        <span>Tienda<span className={styles.acento}>React</span></span>
      </Link>
      <nav className={styles.nav} aria-label="Navegación principal">
        <NavLink to="/" end className={claseLink}>Inicio</NavLink>
        <NavLink to="/productos" className={claseLink}>Productos</NavLink>
        <NavLink to="/nosotros" className={claseLink}>Nosotros</NavLink>
        {esAdmin && <NavLink to="/admin" className={claseLink}>Gestión</NavLink>}
        <NavLink to="/carrito" className={claseLink}>
          Carrito
          {cantidadTotal > 0 && <span className={styles.badge} aria-label={`${cantidadTotal} productos`}>{cantidadTotal}</span>}
        </NavLink>
        {estaLogueado ? (
          <>
            <NavLink to="/perfil" className={claseLink}>{usuario.displayName || 'Mi perfil'}</NavLink>
            <button type="button" className={styles.salir} onClick={logout}>Salir</button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={claseLink}>Ingresar</NavLink>
            <Link to="/registro" className={styles.registro}>Registrarse</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;
