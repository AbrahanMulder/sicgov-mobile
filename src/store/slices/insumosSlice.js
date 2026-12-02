import { createSlice } from '@reduxjs/toolkit';

export const CATEGORIAS_INSUMO = ['Carnes', 'Lácteos', 'Vegetales', 'Bebidas', 'Licores', 'Desechables'];
export const UNIDADES = ['kg', 'lt', 'und', 'caja'];

const initialState = {
  proveedores: ['Distribuidora La Lara C.A.', 'Licores del Centro', 'Frigorífico Barquisimeto', 'Agroinsumos Cabudare'],
  insumos: [
    { id: 'INS-01', nombre: 'Jamón serrano', categoria: 'Carnes', unidad: 'kg', stock: 12, stockMinimo: 5, proveedor: 'Frigorífico Barquisimeto' },
    { id: 'INS-02', nombre: 'Queso manchego', categoria: 'Lácteos', unidad: 'kg', stock: 3, stockMinimo: 4, proveedor: 'Distribuidora La Lara C.A.' },
    { id: 'INS-03', nombre: 'Papa', categoria: 'Vegetales', unidad: 'kg', stock: 40, stockMinimo: 15, proveedor: 'Agroinsumos Cabudare' },
    { id: 'INS-04', nombre: 'Ron añejo', categoria: 'Licores', unidad: 'und', stock: 8, stockMinimo: 6, proveedor: 'Licores del Centro' },
    { id: 'INS-05', nombre: 'Vasos descartables', categoria: 'Desechables', unidad: 'caja', stock: 2, stockMinimo: 3, proveedor: 'Distribuidora La Lara C.A.' },
  ],
};

export const insumosSlice = createSlice({
  name: 'insumos',
  initialState,
  reducers: {
    agregarInsumo: (state, action) => {
      const n = state.insumos.length + 1;
      state.insumos.unshift({ ...action.payload, id: `INS-${String(n).padStart(2, '0')}` });
    },
    ajustarStock: (state, action) => {
      const insumo = state.insumos.find(i => i.id === action.payload.id);
      if (insumo) insumo.stock = Math.max(0, insumo.stock + action.payload.delta);
    },
  },
});

export const { agregarInsumo, ajustarStock } = insumosSlice.actions;
export default insumosSlice.reducer;
