const esUrlValida = (valor) => {
  // Acepta URLs web (https://...) o rutas de imágenes locales (/images/foto.jpeg, ../images/foto.jpeg)
  if (/^(\/|\.\/|\.\.\/)/.test(valor)) return true;
  try {
    const url = new URL(valor);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

export function validarProducto({ nombre, precio, stock, categoria, urlImagen }) {
  const errores = {};

  if (!nombre.trim()) errores.nombre = 'El nombre es obligatorio.';
  else if (nombre.trim().length < 3) errores.nombre = 'El nombre debe tener al menos 3 caracteres.';

  if (precio === '' || Number.isNaN(Number(precio))) errores.precio = 'El precio es obligatorio.';
  else if (Number(precio) <= 0) errores.precio = 'El precio debe ser mayor a 0.';

  if (stock === '' || Number.isNaN(Number(stock))) errores.stock = 'El stock es obligatorio.';
  else if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
    errores.stock = 'El stock debe ser un número entero mayor o igual a 0.';
  }

  if (!categoria.trim()) errores.categoria = 'La categoría es obligatoria.';

  if (!urlImagen.trim()) errores.urlImagen = 'La URL de la imagen es obligatoria.';
  else if (!esUrlValida(urlImagen.trim())) {
    errores.urlImagen = 'Ingresá una URL válida (https://...) o una ruta local (/images/foto.jpg).';
  }

  return errores;
}

export function validarCupon({ codigo, descuento }) {
  const errores = {};

  if (!codigo.trim()) errores.codigo = 'El código es obligatorio.';
  else if (!/^[A-Za-z0-9_-]{3,20}$/.test(codigo.trim())) {
    errores.codigo = 'Usá entre 3 y 20 letras, números, guiones o guion bajo (sin espacios).';
  }

  if (descuento === '' || Number.isNaN(Number(descuento))) errores.descuento = 'El descuento es obligatorio.';
  else if (!Number.isInteger(Number(descuento)) || Number(descuento) < 1 || Number(descuento) > 90) {
    errores.descuento = 'El descuento debe ser un entero entre 1 y 90 (%).';
  }

  return errores;
}

export const formatearPrecio = (valor) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(Number(valor));
