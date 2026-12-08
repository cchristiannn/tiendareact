import { Link } from 'react-router-dom';

function NoEncontrada() {
  return (
    <section className="pagina pagina--centrada">
      <h1 className="pagina__titulo">404 · Página no encontrada</h1>
      <p className="pagina__texto">La página que buscás no existe o fue movida.</p>
      <Link className="btn btn--primario" to="/">Volver al inicio</Link>
    </section>
  );
}

export default NoEncontrada;
