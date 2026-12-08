import { EquipoListContainer } from '../Componentes/Equipo/EquipoListContainer/EquipoListContainer';

function Nosotros() {
  return (
    <section className="pagina">
      <h1 className="pagina__titulo">Conocé nuestro equipo</h1>
      <p className="pagina__texto">Somos una tienda de tecnología dedicada a acercarte los componentes y accesorios que necesitás para armar tu setup.</p>
      <EquipoListContainer />
    </section>
  );
}

export default Nosotros;
