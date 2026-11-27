import { createSlice } from '@reduxjs/toolkit';
const initialState = {
  areas: [{
    id: 'ARE-01',
    nombre: 'Terraza Principal',
    descripcion: 'Zona al aire libre con vista panorámica'
  }, {
    id: 'ARE-02',
    nombre: 'Salón VIP',
    descripcion: 'Espacio climatizado para eventos y reuniones'
  }, {
    id: 'ARE-03',
    nombre: 'Barra & Lounge',
    descripcion: 'Atención rápida de coctelería y tapas'
  }, {
    id: 'ARE-04',
    nombre: 'Jardín Exterior',
    descripcion: 'Mesas rodeadas de vegetación'
  }],
  mesas: [{
    id: 'MES-01',
    numero: 1,
    areaId: 'ARE-01',
    areaNombre: 'Terraza Principal',
    capacidad: 4,
    estatus: 'Disponible'
  }, {
    id: 'MES-02',
    numero: 2,
    areaId: 'ARE-01',
    areaNombre: 'Terraza Principal',
    capacidad: 4,
    estatus: 'Ocupada',
    comandaActivaId: 'PED-101',
    clienteActual: 'Carlos Pérez'
  }, {
    id: 'MES-03',
    numero: 3,
    areaId: 'ARE-01',
    areaNombre: 'Terraza Principal',
    capacidad: 6,
    estatus: 'Disponible'
  }, {
    id: 'MES-04',
    numero: 4,
    areaId: 'ARE-02',
    areaNombre: 'Salón VIP',
    capacidad: 8,
    estatus: 'Reservada',
    clienteActual: 'Empresa Tapas Corp'
  }, {
    id: 'MES-05',
    numero: 5,
    areaId: 'ARE-02',
    areaNombre: 'Salón VIP',
    capacidad: 4,
    estatus: 'Disponible'
  }, {
    id: 'MES-06',
    numero: 6,
    areaId: 'ARE-03',
    areaNombre: 'Barra & Lounge',
    capacidad: 2,
    estatus: 'Ocupada',
    comandaActivaId: 'PED-102',
    clienteActual: 'Ana Gómez'
  }, {
    id: 'MES-07',
    numero: 7,
    areaId: 'ARE-03',
    areaNombre: 'Barra & Lounge',
    capacidad: 2,
    estatus: 'Disponible'
  }, {
    id: 'MES-08',
    numero: 8,
    areaId: 'ARE-04',
    areaNombre: 'Jardín Exterior',
    capacidad: 4,
    estatus: 'Disponible'
  }, {
    id: 'MES-09',
    numero: 9,
    areaId: 'ARE-04',
    areaNombre: 'Jardín Exterior',
    capacidad: 6,
    estatus: 'Disponible'
  }],
  filtroAreaSeleccionada: null
};
export const mesasSlice = createSlice({
  name: 'mesas',
  initialState,
  reducers: {
    setFiltroArea: (state, action) => {
      state.filtroAreaSeleccionada = action.payload;
    },
    asignarMesaAPedido: (state, action) => {
      const mesa = state.mesas.find(m => m.id === action.payload.mesaId);
      if (mesa) {
        mesa.estatus = 'Ocupada';
        mesa.comandaActivaId = action.payload.pedidoId;
        mesa.clienteActual = action.payload.cliente;
      }
    },
    liberarMesa: (state, action) => {
      const mesa = state.mesas.find(m => m.id === action.payload);
      if (mesa) {
        mesa.estatus = 'Disponible';
        mesa.comandaActivaId = undefined;
        mesa.clienteActual = undefined;
      }
    },
    cambiarEstadoMesa: (state, action) => {
      const mesa = state.mesas.find(m => m.id === action.payload.mesaId);
      if (mesa) {
        mesa.estatus = action.payload.estatus;
      }
    }
  }
});
export const {
  setFiltroArea,
  asignarMesaAPedido,
  liberarMesa,
  cambiarEstadoMesa
} = mesasSlice.actions;
export default mesasSlice.reducer;