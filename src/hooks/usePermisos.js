import { useAppDispatch, useAppSelector } from '../store';
import { solicitarPermiso, resolverPermiso } from '../store/slices/permisosSlice';

// Custom Hook: solicitudes de permisos laborales.
export const usePermisos = () => {
  const dispatch = useAppDispatch();
  const permisos = useAppSelector(state => state.permisos.permisos);

  return {
    permisos,
    pendientes: permisos.filter(p => p.estatus === 'Pendiente').length,
    solicitar: datos => dispatch(solicitarPermiso(datos)),
    aprobar: id => dispatch(resolverPermiso({ id, estatus: 'Aprobado' })),
    rechazar: id => dispatch(resolverPermiso({ id, estatus: 'Rechazado' })),
  };
};
