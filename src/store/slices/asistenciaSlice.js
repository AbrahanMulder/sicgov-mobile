import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  registros: [
    { id: 'ASI-01', empleadoId: 'EMP-04', empleadoNombre: 'Abrahan Rodriguez', fecha: '2026-12-01', horaEntrada: '08:02', horaSalida: '16:05', estatus: 'Presente' },
    { id: 'ASI-02', empleadoId: 'EMP-05', empleadoNombre: 'Santiago Coello', fecha: '2026-12-01', horaEntrada: '08:41', horaSalida: '16:00', estatus: 'Tarde' },
    { id: 'ASI-03', empleadoId: 'EMP-03', empleadoNombre: 'Leizer Torrealba', fecha: '2026-12-01', horaEntrada: '', horaSalida: '', estatus: 'Ausente' },
  ],
};

export const asistenciaSlice = createSlice({
  name: 'asistencia',
  initialState,
  reducers: {
    registrarAsistencia: (state, action) => {
      const n = state.registros.length + 1;
      state.registros.unshift({ ...action.payload, id: `ASI-${String(n).padStart(2, '0')}` });
    },
    registrarSalida: (state, action) => {
      const reg = state.registros.find(r => r.id === action.payload.id);
      if (reg) reg.horaSalida = action.payload.hora;
    },
  },
});

export const { registrarAsistencia, registrarSalida } = asistenciaSlice.actions;
export default asistenciaSlice.reducer;
