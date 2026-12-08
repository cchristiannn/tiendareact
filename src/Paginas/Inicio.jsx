import { Link } from 'react-router-dom';
import { ItemListContainer } from '../Componentes/CatalogoItem/ItemListContainer/ItemListContainer';

function Inicio() {
  return (
    <>
      <section className="hero">
        <div className="hero__contenido">
          <p className="hero__eyebrow"><span className="hero__punto" /> COMPONENTES Y ACCESORIOS</p>
          <h1>Armá el setup <span>que querés</span></h1>
          <p className="hero__descripcion">Placas de video, memorias, almacenamiento y periféricos con envíos a todo el país.</p>
          <Link className="hero__boton" to="/productos">Ver todos los productos <span aria-hidden="true">→</span></Link>
          <div className="hero__datos">
            <div><strong>Envíos a todo el país</strong><span>Rápidos y seguros</span></div>
            <div><strong>Cupones de descuento</strong><span>Aplicalos en tu carrito</span></div>
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__circulo">
            <div className="hero__chip"><span>TR</span><strong>PC</strong><small>TIENDAREACT</small></div>
            <span className="hero__orb hero__orb--uno" />
            <span className="hero__orb hero__orb--dos" />
          </div>
        </div>
      </section>

      <ItemListContainer mensaje="Productos en oferta" soloOfertas />
    </>
  );
}

export default Inicio;
