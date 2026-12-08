import { useState } from 'react';
import FormularioProducto from '../FormularioProducto/FormularioProducto';
import { actualizarProducto, crearProducto } from '../../../services/productosService';
import { validarProducto } from '../../../utils/validaciones';

const formularioVacio = { nombre: '', precio: '', stock: '', categoria: '', urlImagen: '', oferta: false };

const desdeProducto = (producto) => ({
  nombre: producto.nombre ?? '',
  precio: String(producto.precio ?? ''),
  stock: String(producto.stock ?? ''),
  categoria: producto.categoria ?? '',
  urlImagen: producto.urlImagen ?? '',
  oferta: Boolean(producto.oferta),
});

function FormularioContainer({ productoEditando = null, alGuardar, alCancelar }) {
  const [datosForm, setDatosForm] = useState(productoEditando ? desdeProducto(productoEditando) : formularioVacio);
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [tipoMensaje, setTipoMensaje] = useState('');

  const manejarCambio = (evento) => {
    const { name, value, type, checked } = evento.target;
    setDatosForm((anteriores) => ({ ...anteriores, [name]: type === 'checkbox' ? checked : value }));
    setErrores((anteriores) => ({ ...anteriores, [name]: undefined }));
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setMensaje('');

    const erroresValidacion = validarProducto(datosForm);
    setErrores(erroresValidacion);
    if (Object.keys(erroresValidacion).length > 0) {
      setTipoMensaje('error');
      setMensaje('Revisá los campos marcados.');
      return;
    }

    setGuardando(true);
    try {
      if (productoEditando) {
        await actualizarProducto(productoEditando.id, datosForm);
      } else {
        await crearProducto(datosForm);
        setDatosForm(formularioVacio);
      }
      setTipoMensaje('exito');
      setMensaje(productoEditando ? 'Producto actualizado correctamente.' : 'Producto agregado correctamente.');
      alGuardar?.();
    } catch (error) {
      console.error('Error al guardar el producto:', error);
      setTipoMensaje('error');
      setMensaje(`No se pudo guardar el producto: ${error.message}`);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <FormularioProducto
      datosForm={datosForm}
      errores={errores}
      manejarCambio={manejarCambio}
      manejarEnvio={manejarEnvio}
      guardando={guardando}
      mensaje={mensaje}
      tipoMensaje={tipoMensaje}
      editando={Boolean(productoEditando)}
      cancelarEdicion={alCancelar}
    />
  );
}

export default FormularioContainer;
