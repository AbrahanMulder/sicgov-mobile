import { createSlice } from '@reduxjs/toolkit';
const initialState = {
  pedidos: [{
    id: 'PED-101',
    mesaId: 'MES-02',
    mesaNumero: 2,
    areaNombre: 'Terraza Principal',
    clienteNombre: 'Carlos Pérez',
    clienteCedula: '19456123',
    meseroNombre: 'Abrahan Rodriguez',
    items: [{
      productoId: 'PRD-04',
      nombre: 'Burger Gourmet Tapas & Bar',
      precioUnitario: 8.5,
      cantidad: 2
    }, {
      productoId: 'PRD-07',
      nombre: 'Mojito Clásico con Menta',
      precioUnitario: 4.0,
      cantidad: 2
    }],
    subtotal: 25.0,
    iva: 4.0,
    total: 29.0,
    estatus: 'Preparando',
    origen: 'POS_Mesonero',
    creadoEn: '2026-11-26 20:30'
  }, {
    id: 'PED-102',
    mesaId: 'MES-06',
    mesaNumero: 6,
    areaNombre: 'Barra & Lounge',
    clienteNombre: 'Ana Gómez',
    clienteCedula: '24789456',
    meseroNombre: 'Santiago Coello',
    items: [{
      productoId: 'PRD-01',
      nombre: 'Tapa de Jamón Serrano y Tomate',
      precioUnitario: 4.5,
      cantidad: 1
    }, {
      productoId: 'PRD-08',
      nombre: 'Sangría Española de la Casa',
      precioUnitario: 4.5,
      cantidad: 1
    }],
    subtotal: 9.0,
    iva: 1.44,
    total: 10.44,
    estatus: 'Pendiente',
    origen: 'QR_Cliente',
    creadoEn: '2026-11-26 21:05'
  }]
};
export const pedidosSlice = createSlice({
  name: 'pedidos',
  initialState,
  reducers: {
    crearPedido: (state, action) => {
      const nuevoId = `PED-${100 + state.pedidos.length + 1}`;
      const fecha = new Date().toISOString().replace('T', ' ').substring(0, 16);
      state.pedidos.unshift({
        ...action.payload,
        id: nuevoId,
        creadoEn: fecha
      });
    },
    actualizarEstatusPedido: (state, action) => {
      const pedido = state.pedidos.find(p => p.id === action.payload.id);
      if (pedido) {
        pedido.estatus = action.payload.estatus;
      }
    },
    pagarYFinalizarPedido: (state, action) => {
      const pedido = state.pedidos.find(p => p.id === action.payload);
      if (pedido) {
        pedido.estatus = 'Pagado';
      }
    }
  }
});
export const {
  crearPedido,
  actualizarEstatusPedido,
  pagarYFinalizarPedido
} = pedidosSlice.actions;
export default pedidosSlice.reducer;