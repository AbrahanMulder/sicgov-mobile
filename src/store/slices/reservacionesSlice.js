import { createSlice } from '@reduxjs/toolkit';
const initialState = {
  reservaciones: [{
    id: 'RES-01',
    clienteNombre: 'Mariangel Bokor',
    clienteCedula: '27789012',
    telefono: '04121234567',
    personas: 4,
    areaId: 'ARE-02',
    areaNombre: 'Salón VIP',
    fecha: '2026-11-27',
    hora: '19:30',
    notas: 'Celebración de cumpleaños corporativo',
    estatus: 'Confirmada'
  }, {
    id: 'RES-02',
    clienteNombre: 'Dr. Roberto Mendoza',
    clienteCedula: '12456789',
    telefono: '04149876543',
    personas: 2,
    areaId: 'ARE-01',
    areaNombre: 'Terraza Principal',
    fecha: '2026-11-27',
    hora: '20:00',
    notas: 'Mesa con vista a la ciudad',
    estatus: 'Pendiente'
  }]
};
export const reservacionesSlice = createSlice({
  name: 'reservaciones',
  initialState,
  reducers: {
    crearReservacion: (state, action) => {
      const nuevoId = `RES-${state.reservaciones.length + 1 < 10 ? '0' : ''}${state.reservaciones.length + 1}`;
      state.reservaciones.unshift({
        ...action.payload,
        id: nuevoId
      });
    },
    cambiarEstatusReservacion: (state, action) => {
      const res = state.reservaciones.find(r => r.id === action.payload.id);
      if (res) {
        res.estatus = action.payload.estatus;
      }
    }
  }
});
export const {
  crearReservacion,
  cambiarEstatusReservacion
} = reservacionesSlice.actions;
export default reservacionesSlice.reducer;