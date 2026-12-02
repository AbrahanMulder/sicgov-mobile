import { useAppDispatch, useAppSelector } from '../store';
import { agregarInsumo, ajustarStock } from '../store/slices/insumosSlice';

export const estadoStock = insumo => (insumo.stock <= insumo.stockMinimo ? 'Bajo stock' : 'Disponible');

// Custom Hook: inventario de insumos y alertas de reposición.
export const useInsumos = () => {
  const dispatch = useAppDispatch();
  const { insumos, proveedores } = useAppSelector(state => state.insumos);

  const items = insumos.map(i => ({ ...i, estatus: estadoStock(i) }));

  return {
    insumos: items,
    proveedores,
    bajoStock: items.filter(i => i.estatus === 'Bajo stock').length,
    nombreExiste: nombre =>
      insumos.some(i => i.nombre.toLowerCase() === String(nombre).trim().toLowerCase()),
    registrarInsumo: datos => dispatch(agregarInsumo(datos)),
    entrada: id => dispatch(ajustarStock({ id, delta: 1 })),
    salida: id => dispatch(ajustarStock({ id, delta: -1 })),
  };
};
