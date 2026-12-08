import { useState } from 'react';
import GestionProductos from '../Componentes/Admin/GestionProductos/GestionProductos';
import GestionCupones from '../Componentes/Admin/GestionCupones/GestionCupones';
import { cargarEquipoInicial } from '../services/equipoService';
import styles from './Admin.module.css';

function CargaEquipo() {
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });

  const cargar = async () => {
    try {
      const cantidad = await cargarEquipoInicial();
      setMensaje({ texto: `Se cargaron ${cantidad} integrantes del equipo.`, tipo: 'exito' });
    } catch (e) {
      setMensaje({ texto: e.message, tipo: 'error' });
    }
  };

  return (
    <div className="tarjeta-form">
      
    </div>
  );
}

const PESTANIAS = [
  { id: 'productos', texto: 'Productos' },
  { id: 'cupones', texto: 'Cupones' }
];

function Admin() {
  const [activa, setActiva] = useState('productos');

  return (
    <section className="pagina pagina--ancha">
      <h1 className="pagina__titulo">Panel de gestión</h1>
      <div className={styles.pestanias} role="tablist" aria-label="Secciones de gestión">
        {PESTANIAS.map((p) => (
          <button
            key={p.id} type="button" role="tab" aria-selected={activa === p.id}
            className={`${styles.pestania} ${activa === p.id ? styles.activa : ''}`}
            onClick={() => setActiva(p.id)}
          >
            {p.texto}
          </button>
        ))}
      </div>
      <div role="tabpanel">
        {activa === 'productos' && <GestionProductos />}
        {activa === 'cupones' && <GestionCupones />}
      </div>
    </section>
  );
}

export default Admin;
