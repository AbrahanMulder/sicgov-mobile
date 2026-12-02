import { useAppDispatch, useAppSelector } from '../store';
import { crearPromocion, alternarPromocion } from '../store/slices/promocionesSlice';
import { hoyISO } from '../config/validation';

// Custom Hook: promociones del restaurante (una promoción vencida se muestra como "Vencida").
export const usePromociones = () => {
  const dispatch = useAppDispatch();
  const promociones = useAppSelector(state => state.promociones.promociones);

  const items = promociones.map(p => ({
    ...p,
    estatus: p.vigenteHasta < hoyISO() ? 'Vencida' : p.activa ? 'Activa' : 'Inactiva',
  }));

  return {
    promociones: items,
    activas: items.filter(p => p.estatus === 'Activa').length,
    codigoExiste: codigo => promociones.some(p => p.codigo === String(codigo).trim().toUpperCase()),
    registrarPromocion: datos => dispatch(crearPromocion(datos)),
    alternar: id => dispatch(alternarPromocion(id)),
  };
};
