import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

function Perfil() {
  const { usuario, esAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const salir = async () => {
    await logout();
    navigate('/');
  };

  return (
    <section className="pagina pagina--angosta">
      <h1 className="pagina__titulo">Mi perfil</h1>
      <div className="tarjeta-form">
        <p className="pagina__texto"><strong>Nombre:</strong> {usuario.displayName || '—'}</p>
        <p className="pagina__texto"><strong>Email:</strong> {usuario.email}</p>
        <p className="pagina__texto"><strong>Rol:</strong> {esAdmin ? 'Administrador' : 'Cliente'}</p>
        {esAdmin && <Link className="btn btn--secundario btn--ancho" to="/admin">Ir a Gestión de productos y cupones</Link>}
        <button type="button" className="btn btn--fantasma btn--ancho" onClick={salir}>Cerrar sesión</button>
      </div>
    </section>
  );
}

export default Perfil;
