import { useCallback, useEffect, useState } from 'react';
import { Spinner } from '../../Comunes/Spinner/Spinner';
import { crearCupon, eliminarCupon, obtenerCupones } from '../../../services/cuponesService';
import { validarCupon } from '../../../utils/validaciones';
import styles from '../Admin.module.css';

function GestionCupones() {
  const [cupones, setCupones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [aviso, setAviso] = useState('');
  const [form, setForm] = useState({ codigo: '', descuento: '' });
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);

  const cargar = useCallback(async () => {
    try {
      setError('');
      setCupones(await obtenerCupones());
    } catch (e) {
      console.error(e);
      setError(e.message || 'No se pudieron obtener los cupones.');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    cargar();
  }, [cargar]);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setForm((anterior) => ({ ...anterior, [name]: value }));
    setErrores((anterior) => ({ ...anterior, [name]: undefined }));
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setAviso('');
    setError('');
    const erroresValidacion = validarCupon(form);
    setErrores(erroresValidacion);
    if (Object.keys(erroresValidacion).length > 0) return;

    setGuardando(true);
    try {
      await crearCupon(form);
      setAviso(`Cupón ${form.codigo.trim().toUpperCase()} creado.`);
      setForm({ codigo: '', descuento: '' });
      await cargar();
    } catch (e) {
      setError(e.message);
    } finally {
      setGuardando(false);
    }
  };

  const manejarEliminar = async (cupon) => {
    if (!window.confirm(`¿Eliminar el cupón ${cupon.codigo}?`)) return;
    setAviso('');
    try {
      await eliminarCupon(cupon.id);
      setCupones((actuales) => actuales.filter((c) => c.id !== cupon.id));
      setAviso(`Cupón ${cupon.codigo} eliminado.`);
    } catch (e) {
      setError(`No se pudo eliminar el cupón: ${e.message}`);
    }
  };

  return (
    <div className={styles.dosColumnas}>
      <section className={styles.columna} aria-labelledby="titulo-cupon">
        <h2 id="titulo-cupon" className={styles.subtitulo}>Crear cupón</h2>
        <form className="tarjeta-form" onSubmit={manejarEnvio} noValidate>
          <div className="campo">
            <label htmlFor="codigo">Código</label>
            <input id="codigo" name="codigo" type="text" placeholder="VERANO20" value={form.codigo} onChange={manejarCambio} className={errores.codigo ? 'invalido' : ''} />
            {errores.codigo && <span className="campo__error" role="alert">{errores.codigo}</span>}
          </div>
          <div className="campo">
            <label htmlFor="descuento">Descuento (%)</label>
            <input id="descuento" name="descuento" type="number" min="1" max="90" step="1" value={form.descuento} onChange={manejarCambio} className={errores.descuento ? 'invalido' : ''} />
            {errores.descuento && <span className="campo__error" role="alert">{errores.descuento}</span>}
          </div>
          <button type="submit" className="btn btn--primario btn--ancho" disabled={guardando}>
            {guardando ? 'Creando...' : 'Crear cupón'}
          </button>
        </form>
      </section>

      <section className={styles.columna} aria-labelledby="titulo-lista-cupones">
        <h2 id="titulo-lista-cupones" className={styles.subtitulo}>Cupones ({cupones.length})</h2>
        {aviso && <p className="msg msg--exito" role="status">{aviso}</p>}
        {error && <p className="msg msg--error" role="alert">{error}</p>}
        {cargando ? <Spinner texto="Cargando cupones..." /> : cupones.length === 0 ? (
          <p className={styles.vacio}>Todavía no hay cupones creados.</p>
        ) : (
          <ul className={styles.listaSimple}>
            {cupones.map((cupon) => (
              <li key={cupon.id} className={styles.filaSimple}>
                <span><strong>{cupon.codigo}</strong> · {cupon.descuento}% de descuento</span>
                <button type="button" className="btn btn--peligro" onClick={() => manejarEliminar(cupon)}>Eliminar</button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default GestionCupones;
