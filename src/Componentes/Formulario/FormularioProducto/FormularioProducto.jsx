import styles from './FormularioProducto.module.css';

function Campo({ id, label, error, children }) {
  return (
    <div className={styles.grupoInput}>
      <label className={styles.label} htmlFor={id}>{label}</label>
      {children}
      {error && <span className={styles.errorCampo} role="alert">{error}</span>}
    </div>
  );
}

function FormularioProducto({
  datosForm, errores, manejarCambio, manejarEnvio, guardando, mensaje, tipoMensaje, editando, cancelarEdicion,
}) {
  const clase = (campo) => `${styles.input} ${errores[campo] ? styles.inputError : ''}`;

  return (
    <form className={styles.contenedorForm} onSubmit={manejarEnvio} noValidate>
      <Campo id="nombre" label="Nombre del producto" error={errores.nombre}>
        <input className={clase('nombre')} id="nombre" type="text" name="nombre" value={datosForm.nombre} onChange={manejarCambio} />
      </Campo>
      <div className={styles.fila}>
        <Campo id="precio" label="Precio (ARS)" error={errores.precio}>
          <input className={clase('precio')} id="precio" type="number" name="precio" min="1" step="1" value={datosForm.precio} onChange={manejarCambio} />
        </Campo>
        <Campo id="stock" label="Stock" error={errores.stock}>
          <input className={clase('stock')} id="stock" type="number" name="stock" min="0" step="1" value={datosForm.stock} onChange={manejarCambio} />
        </Campo>
      </div>
      <Campo id="categoria" label="Categoría" error={errores.categoria}>
        <input className={clase('categoria')} id="categoria" type="text" name="categoria" list="categorias" value={datosForm.categoria} onChange={manejarCambio} />
        <datalist id="categorias">
          <option value="Periféricos" />
          <option value="Componentes" />
          <option value="Almacenamiento" />
        </datalist>
      </Campo>
      <Campo id="urlImagen" label="URL de la imagen" error={errores.urlImagen}>
        <input
          className={clase('urlImagen')} id="urlImagen" type="text" name="urlImagen"
          placeholder="https://.../imagen.webp  o  /images/imagen.jpeg"
          value={datosForm.urlImagen} onChange={manejarCambio}
        />
      </Campo>
      {datosForm.urlImagen.trim() && !errores.urlImagen && (
        <img className={styles.vista} src={datosForm.urlImagen.trim()} alt="Vista previa del producto" onError={(e) => { e.currentTarget.style.display = 'none'; }} onLoad={(e) => { e.currentTarget.style.display = 'block'; }} />
      )}
      <label className={styles.check}>
        <input type="checkbox" name="oferta" checked={datosForm.oferta} onChange={manejarCambio} />
        Producto en oferta (se muestra en Inicio)
      </label>

      {mensaje && <p className={`${styles.mensaje} ${tipoMensaje === 'error' ? styles.mensajeError : styles.mensajeExito}`} role="status">{mensaje}</p>}

      <div className={styles.acciones}>
        <button className={styles.botonSubmit} type="submit" disabled={guardando}>
          {guardando ? 'Guardando...' : editando ? 'Guardar cambios' : 'Agregar producto'}
        </button>
        {editando && (
          <button className={styles.botonCancelar} type="button" onClick={cancelarEdicion} disabled={guardando}>
            Cancelar edición
          </button>
        )}
      </div>
    </form>
  );
}

export default FormularioProducto;
