import { useEffect, useMemo, useState } from 'react';
import { buscarCupon } from '../services/cuponesService';
import { CarritoContext } from './CarritoContext';

const CLAVE = 'tiendareact-carrito';

const leerGuardado = () => {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(guardado) ? guardado : [];
  } catch {
    return [];
  }
};

export function CarritoProvider({ children }) {
  const [items, setItems] = useState(leerGuardado);
  const [cupon, setCupon] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(items));
    } catch {
    }
  }, [items]);

  const valor = useMemo(() => {
    const agregar = (producto) => {
      const existente = items.find((item) => item.id === producto.id);
      const cantidadActual = existente?.cantidad ?? 0;

      if (producto.stock <= 0) return { ok: false, mensaje: 'Producto sin stock.' };
      if (cantidadActual + 1 > producto.stock) {
        return { ok: false, mensaje: `Solo hay ${producto.stock} unidades disponibles.` };
      }

      setItems((actuales) =>
        existente
          ? actuales.map((item) => (item.id === producto.id ? { ...item, cantidad: item.cantidad + 1, stock: producto.stock } : item))
          : [...actuales, {
              id: producto.id, nombre: producto.nombre, precio: Number(producto.precio),
              urlImagen: producto.urlImagen, stock: producto.stock, cantidad: 1,
            }]
      );
      return { ok: true, mensaje: 'Producto agregado al carrito.' };
    };

    const restar = (id) =>
      setItems((actuales) =>
        actuales.flatMap((item) => {
          if (item.id !== id) return [item];
          return item.cantidad > 1 ? [{ ...item, cantidad: item.cantidad - 1 }] : [];
        })
      );

    const eliminar = (id) => setItems((actuales) => actuales.filter((item) => item.id !== id));

    const vaciar = () => {
      setItems([]);
      setCupon(null);
    };

    const aplicarCupon = async (codigo) => {
      const encontrado = await buscarCupon(codigo);
      if (!encontrado) throw new Error('El cupón no existe.');
      setCupon({ codigo: encontrado.codigo, descuento: encontrado.descuento });
    };

    const quitarCupon = () => setCupon(null);

    const cantidadTotal = items.reduce((suma, item) => suma + item.cantidad, 0);
    const subtotal = items.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
    const montoDescuento = cupon ? Math.round((subtotal * cupon.descuento) / 100) : 0;

    return {
      items, cupon, cantidadTotal, subtotal, montoDescuento, total: subtotal - montoDescuento,
      agregar, restar, eliminar, vaciar, aplicarCupon, quitarCupon,
    };
  }, [items, cupon]);

  return <CarritoContext.Provider value={valor}>{children}</CarritoContext.Provider>;
}
