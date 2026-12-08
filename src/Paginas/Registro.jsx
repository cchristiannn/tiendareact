import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

function Registro() {
  const { registro, estaLogueado } = useAuth();
  const navigate = useNavigate();
  const ubicacion = useLocation();
  const destino = ubicacion.state?.desde || '/';
  const [datos, setDatos] = useState({ nombre: '', email: '', password: '', repetir: '' });
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  if (estaLogueado && !enviando) return <Navigate to={destino} replace />;

  const manejarCambio = (e) => setDatos((d) => ({ ...d, [e.target.name]: e.target.value }));

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setError('');
    if (!datos.nombre.trim()) return setError('El nombre es obligatorio.');
    if (!datos.email.trim()) return setError('El email es obligatorio.');
    if (datos.password.length < 6) return setError('La contraseña debe tener al menos 6 caracteres.');
    if (datos.password !== datos.repetir) return setError('Las contraseñas no coinciden.');
    setEnviando(true);
    try {
      await registro(datos.nombre, datos.email, datos.password);
      navigate(destino, { replace: true });
    } catch (err) {
      setError(err.message);
      setEnviando(false);
    }
  };

  return (
    <section className="pagina pagina--angosta">
      <h1 className="pagina__titulo">Crear cuenta</h1>
      <form className="tarjeta-form" onSubmit={manejarEnvio} noValidate>
        <div className="campo">
          <label htmlFor="nombre">Nombre</label>
          <input id="nombre" name="nombre" type="text" autoComplete="name" value={datos.nombre} onChange={manejarCambio} />
        </div>
        <div className="campo">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" value={datos.email} onChange={manejarCambio} />
        </div>
        <div className="campo">
          <label htmlFor="password">Contraseña</label>
          <input id="password" name="password" type="password" autoComplete="new-password" value={datos.password} onChange={manejarCambio} />
        </div>
        <div className="campo">
          <label htmlFor="repetir">Repetir contraseña</label>
          <input id="repetir" name="repetir" type="password" autoComplete="new-password" value={datos.repetir} onChange={manejarCambio} />
        </div>
        {error && <p className="msg msg--error" role="alert">{error}</p>}
        <button type="submit" className="btn btn--primario btn--ancho" disabled={enviando}>{enviando ? 'Creando cuenta...' : 'Registrarme'}</button>
        <p className="pagina__texto">¿Ya tenés cuenta? <Link to="/login" state={ubicacion.state}>Ingresá</Link></p>
      </form>
    </section>
  );
}

export default Registro;
