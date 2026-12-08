import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

function Login() {
  const { login, estaLogueado } = useAuth();
  const navigate = useNavigate();
  const ubicacion = useLocation();
  const destino = ubicacion.state?.desde || '/';
  const [datos, setDatos] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  if (estaLogueado && !enviando) return <Navigate to={destino} replace />;

  const manejarCambio = (e) => setDatos((d) => ({ ...d, [e.target.name]: e.target.value }));

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setError('');
    if (!datos.email.trim() || !datos.password) return setError('Completá el email y la contraseña.');
    setEnviando(true);
    try {
      await login(datos.email, datos.password);
      navigate(destino, { replace: true });
    } catch (err) {
      setError(err.message);
      setEnviando(false);
    }
  };

  return (
    <section className="pagina pagina--angosta">
      <h1 className="pagina__titulo">Ingresar</h1>
      <form className="tarjeta-form" onSubmit={manejarEnvio} noValidate>
        <div className="campo">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" value={datos.email} onChange={manejarCambio} />
        </div>
        <div className="campo">
          <label htmlFor="password">Contraseña</label>
          <input id="password" name="password" type="password" autoComplete="current-password" value={datos.password} onChange={manejarCambio} />
        </div>
        {error && <p className="msg msg--error" role="alert">{error}</p>}
        <button type="submit" className="btn btn--primario btn--ancho" disabled={enviando}>{enviando ? 'Ingresando...' : 'Ingresar'}</button>
        <p className="pagina__texto">¿No tenés cuenta? <Link to="/registro" state={ubicacion.state}>Registrate</Link></p>
      </form>
    </section>
  );
}

export default Login;
