import { useAppDispatch, useAppSelector } from '../store';
import { registrarAsistencia, registrarSalida } from '../store/slices/asistenciaSlice';
import { ahoraHHMM, hoyISO } from '../config/validation';

// Hora límite de entrada sin retraso (jornada 08:00 con 15 min de tolerancia).
const HORA_LIMITE = '08:15';

export const calcularEstatus = horaEntrada => (horaEntrada > HORA_LIMITE ? 'Tarde' : 'Presente');

// Custom Hook: control de asistencia del personal.
export const useAsistencia = () => {
  const dispatch = useAppDispatch();
  const registros = useAppSelector(state => state.asistencia.registros);
  const empleados = useAppSelector(state => state.empleados.empleados);
  const user = useAppSelector(state => state.auth.user);

  const miEmpleado = empleados.find(e => e.correo === user?.correo);
  const miRegistroHoy = registros.find(r => r.empleadoId === miEmpleado?.id && r.fecha === hoyISO());

  const marcarEntrada = () => {
    if (!miEmpleado || miRegistroHoy) return false;
    const hora = ahoraHHMM();
    dispatch(registrarAsistencia({
      empleadoId: miEmpleado.id,
      empleadoNombre: miEmpleado.nombre,
      fecha: hoyISO(),
      horaEntrada: hora,
      horaSalida: '',
      estatus: calcularEstatus(hora),
    }));
    return true;
  };

  const marcarSalida = () => {
    if (!miRegistroHoy || miRegistroHoy.horaSalida) return false;
    dispatch(registrarSalida({ id: miRegistroHoy.id, hora: ahoraHHMM() }));
    return true;
  };

  return {
    registros,
    empleados,
    miEmpleado,
    miRegistroHoy,
    presentes: registros.filter(r => r.estatus !== 'Ausente').length,
    ausentes: registros.filter(r => r.estatus === 'Ausente').length,
    registrarManual: datos => dispatch(registrarAsistencia(datos)),
    marcarEntrada,
    marcarSalida,
  };
};
