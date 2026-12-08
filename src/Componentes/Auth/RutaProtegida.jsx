import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { Spinner } from '../Comunes/Spinner/Spinner';

function RutaProtegida({ children, soloAdmin = false }) {
  const { estaLogueado, esAdmin, cargando } = useAuth();
  const ubicacion = useLocation();

  if (cargando) return <Spinner texto="Verificando sesión..." />;
  if (!estaLogueado) return <Navigate to="/login" replace state={{ desde: ubicacion.pathname }} />;
  if (soloAdmin && !esAdmin) return <Navigate to="/" replace />;

  return children;
}

export default RutaProtegida;
