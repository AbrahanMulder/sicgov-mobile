import { useAppDispatch, useAppSelector } from '../store';
import { crearPedido, actualizarEstatusPedido, pagarYFinalizarPedido } from '../store/slices/pedidosSlice';
import { asignarMesaAPedido, liberarMesa } from '../store/slices/mesasSlice';
export const useOrders = () => {
  const dispatch = useAppDispatch();
  const pedidos = useAppSelector(state => state.pedidos.pedidos);
  const mesas = useAppSelector(state => state.mesas.mesas);
  const currentUser = useAppSelector(state => state.auth.user);

  // Calcula subtotal, IVA (16%) y total
  const calcularTotales = items => {
    const subtotal = items.reduce((acc, item) => acc + item.precioUnitario * item.cantidad, 0);
    const iva = Number((subtotal * 0.16).toFixed(2));
    const total = Number((subtotal + iva).toFixed(2));
    return {
      subtotal,
      iva,
      total
    };
  };

  // Crear una nueva comanda y marcar la mesa como Ocupada
  const registrarComanda = params => {
    const mesa = mesas.find(m => m.id === params.mesaId);
    if (!mesa) {
      throw new Error('La mesa seleccionada no existe.');
    }
    const {
      subtotal,
      iva,
      total
    } = calcularTotales(params.items);
    dispatch(crearPedido({
      mesaId: mesa.id,
      mesaNumero: mesa.numero,
      areaNombre: mesa.areaNombre,
      clienteNombre: params.clienteNombre,
      clienteCedula: params.clienteCedula,
      meseroNombre: currentUser ? currentUser.nombre : 'Servicio Digital',
      items: params.items,
      subtotal,
      iva,
      total,
      estatus: 'Pendiente',
      origen: params.origen || 'POS_Mesonero'
    }));

    // Ocupar mesa
    dispatch(asignarMesaAPedido({
      mesaId: mesa.id,
      pedidoId: `PED-TMP`,
      cliente: params.clienteNombre
    }));
  };

  // Cambiar estado en cocina (Pendiente -> Preparando -> Listo -> Entregado)
  const avanzarEstadoComanda = (pedidoId, nuevoEstatus) => {
    dispatch(actualizarEstatusPedido({
      id: pedidoId,
      estatus: nuevoEstatus
    }));
  };

  // Facturar y liberar automáticamente la mesa
  const cobrarYLiberarMesa = (pedidoId, mesaId) => {
    dispatch(pagarYFinalizarPedido(pedidoId));
    dispatch(liberarMesa(mesaId));
  };

  // Métricas
  const pedidosActivos = pedidos.filter(p => p.estatus !== 'Pagado' && p.estatus !== 'Cancelado');
  const totalVentasDelDia = pedidos.filter(p => p.estatus === 'Pagado').reduce((acc, p) => acc + p.total, 0);
  return {
    pedidos,
    pedidosActivos,
    totalVentasDelDia,
    calcularTotales,
    registrarComanda,
    avanzarEstadoComanda,
    cobrarYLiberarMesa
  };
};