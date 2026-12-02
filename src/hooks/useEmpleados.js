import { useAppDispatch, useAppSelector } from '../store';
import { agregarEmpleado, alternarEstatusEmpleado } from '../store/slices/empleadosSlice';

// Custom Hook: gestión del personal (módulo Empleados).
export const useEmpleados = () => {
  const dispatch = useAppDispatch();
  const empleados = useAppSelector(state => state.empleados.empleados);

  const activos = empleados.filter(e => e.estatus === 'Activo').length;
  const cedulaExiste = cedula =>
    empleados.some(e => e.cedula.toLowerCase() === String(cedula).trim().toLowerCase());
  const correoExiste = correo =>
    empleados.some(e => e.correo.toLowerCase() === String(correo).trim().toLowerCase());

  return {
    empleados,
    activos,
    inactivos: empleados.length - activos,
    cedulaExiste,
    correoExiste,
    registrarEmpleado: datos => dispatch(agregarEmpleado(datos)),
    alternarEstatus: id => dispatch(alternarEstatusEmpleado(id)),
  };
};
