import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  promociones: [
    { id: 'PRM-01', titulo: 'Happy Hour de Tapas', codigo: 'HAPPY2X1', descripcion: '2x1 en tapas seleccionadas de lunes a jueves de 5 a 7 pm.', descuento: 50, vigenteHasta: '2026-12-31', activa: true },
    { id: 'PRM-02', titulo: 'Cumpleaños Good Vibes', codigo: 'CUMPLE15', descripcion: 'Descuento para el cumpleañero con reserva previa.', descuento: 15, vigenteHasta: '2026-12-31', activa: true },
    { id: 'PRM-03', titulo: 'Noche de Cócteles', codigo: 'COCTEL20', descripcion: 'Cócteles de la casa con descuento los viernes.', descuento: 20, vigenteHasta: '2026-11-15', activa: false },
  ],
};

export const promocionesSlice = createSlice({
  name: 'promociones',
  initialState,
  reducers: {
    crearPromocion: (state, action) => {
      const n = state.promociones.length + 1;
      state.promociones.unshift({ ...action.payload, id: `PRM-${String(n).padStart(2, '0')}`, activa: true });
    },
    alternarPromocion: (state, action) => {
      const p = state.promociones.find(x => x.id === action.payload);
      if (p) p.activa = !p.activa;
    },
  },
});

export const { crearPromocion, alternarPromocion } = promocionesSlice.actions;
export default promocionesSlice.reducer;
