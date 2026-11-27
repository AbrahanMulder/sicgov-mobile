import { useAppDispatch, useAppSelector } from '../store';
import { setFiltroArea, liberarMesa, cambiarEstadoMesa } from '../store/slices/mesasSlice';
export const useTables = () => {
  const dispatch = useAppDispatch();
  const {
    areas,
    mesas,
    filtroAreaSeleccionada
  } = useAppSelector(state => state.mesas);

  // Filtrar mesas por área
  const mesasFiltradas = filtroAreaSeleccionada ? mesas.filter(m => m.areaId === filtroAreaSeleccionada) : mesas;

  // Métricas
  const totalMesas = mesas.length;
  const mesasDisponibles = mesas.filter(m => m.estatus === 'Disponible').length;
  const mesasOcupadas = mesas.filter(m => m.estatus === 'Ocupada').length;
  const mesasReservadas = mesas.filter(m => m.estatus === 'Reservada').length;
  const seleccionarArea = areaId => {
    dispatch(setFiltroArea(areaId));
  };
  const desocuparMesa = mesaId => {
    dispatch(liberarMesa(mesaId));
  };
  const actualizarEstatusMesa = (mesaId, estatus) => {
    dispatch(cambiarEstadoMesa({
      mesaId,
      estatus
    }));
  };
  return {
    areas,
    mesas: mesasFiltradas,
    todasLasMesas: mesas,
    filtroAreaSeleccionada,
    totalMesas,
    mesasDisponibles,
    mesasOcupadas,
    mesasReservadas,
    seleccionarArea,
    desocuparMesa,
    actualizarEstatusMesa
  };
};