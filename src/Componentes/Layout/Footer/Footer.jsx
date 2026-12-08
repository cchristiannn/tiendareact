import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.contenedor}>
        <div className={styles.columna}>
          <h3 className={styles.tituloMarca}>Tienda<span>React</span></h3>
          <p className={styles.texto}>Somos una tienda de tecnología dedicada a acercarte componentes y accesorios para armar el setup que necesitás.</p>
        </div>
        <div className={styles.columna}>
          <h4 className={styles.subtitulo}>Explorá</h4>
          <ul className={styles.lista}>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/productos">Productos</Link></li>
            <li><Link to="/nosotros">Nosotros</Link></li>
            <li><Link to="/carrito">Carrito</Link></li>
          </ul>
        </div>
        <div className={styles.columna}>
          <h4 className={styles.subtitulo}>Información</h4>
          <p className={styles.texto}>Buenos Aires, Argentina</p>
          <p className={styles.texto}>Talento Tech</p>
          <p className={styles.texto}>Consultas: contacto@tiendareact.com</p>
        </div>
      </div>
      <div className={styles.copyright}><p>© 2026 TiendaReact · Talento Tech.</p></div>
    </footer>
  );
}

export default Footer;
