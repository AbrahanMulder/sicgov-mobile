import { createSlice } from '@reduxjs/toolkit';

export const TIPOS_PERMISO = ['Reposo médico', 'Asunto personal', 'Vacaciones', 'Estudio', 'Duelo'];

const initialState = {
  permisos: [
    { id: 'PER-01', empleadoId: 'EMP-04', empleadoNombre: 'Abrahan Rodriguez', tipo: 'Estudio', desde: '2026-12-10', hasta: '2026-12-11', motivo: 'Presentación de proyecto sociotecnológico', estatus: 'Pendiente' },
    { id: 'PER-02', empleadoId: 'EMP-05', empleadoNombre: 'Santiago Coello', tipo: 'Reposo médico', desde: '2026-11-20', hasta: '2026-11-22', motivo: 'Reposo indicado por el médico tratante', estatus: 'Aprobado' },
  ],
};

export const permisosSlice = createSlice({
  name: 'permisos',
  initialState,
  reducers: {
    solicitarPermiso: (state, action) => {
      const n = state.permisos.length + 1;
      state.permisos.unshift({ ...action.payload, id: `PER-${String(n).padStart(2, '0')}`, estatus: 'Pendiente' });
    },
    resolverPermiso: (state, action) => {
      const permiso = state.permisos.find(p => p.id === action.payload.id);
      if (permiso) permiso.estatus = action.payload.estatus;
    },
  },
});

export const { solicitarPermiso, resolverPermiso } = permisosSlice.actions;
export default permisosSlice.reducer;
