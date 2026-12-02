import { createSlice } from '@reduxjs/toolkit';

export const CARGOS = ['Administrador', 'Mesonero', 'Cocinero', 'Barista', 'Cajero'];

const initialState = {
  empleados: [
    { id: 'EMP-01', cedula: 'V-25456789', nombre: 'Jorge Cabrera', correo: 'jorge@goodvibes.com', telefono: '0424-5552345', cargo: 'Administrador', fechaIngreso: '2025-03-10', estatus: 'Activo' },
    { id: 'EMP-02', cedula: 'V-27789012', nombre: 'Mariangel Bokor', correo: 'mariangel@goodvibes.com', telefono: '0412-5553456', cargo: 'Administrador', fechaIngreso: '2025-03-10', estatus: 'Activo' },
    { id: 'EMP-03', cedula: 'V-26345678', nombre: 'Leizer Torrealba', correo: 'leizer@goodvibes.com', telefono: '0416-5554567', cargo: 'Cocinero', fechaIngreso: '2025-04-02', estatus: 'Activo' },
    { id: 'EMP-04', cedula: 'V-28123456', nombre: 'Abrahan Rodriguez', correo: 'abrahan@goodvibes.com', telefono: '0414-5551234', cargo: 'Mesonero', fechaIngreso: '2025-05-15', estatus: 'Activo' },
    { id: 'EMP-05', cedula: 'V-29012345', nombre: 'Santiago Coello', correo: 'santiago@goodvibes.com', telefono: '0426-5555678', cargo: 'Mesonero', fechaIngreso: '2025-05-15', estatus: 'Activo' },
    { id: 'EMP-06', cedula: 'V-24111222', nombre: 'Carla Medina', correo: 'carla@goodvibes.com', telefono: '0412-5556789', cargo: 'Barista', fechaIngreso: '2025-08-01', estatus: 'Inactivo' },
  ],
};

export const empleadosSlice = createSlice({
  name: 'empleados',
  initialState,
  reducers: {
    agregarEmpleado: (state, action) => {
      const n = state.empleados.length + 1;
      state.empleados.unshift({ ...action.payload, id: `EMP-${String(n).padStart(2, '0')}`, estatus: 'Activo' });
    },
    alternarEstatusEmpleado: (state, action) => {
      const emp = state.empleados.find(e => e.id === action.payload);
      if (emp) emp.estatus = emp.estatus === 'Activo' ? 'Inactivo' : 'Activo';
    },
  },
});

export const { agregarEmpleado, alternarEstatusEmpleado } = empleadosSlice.actions;
export default empleadosSlice.reducer;
