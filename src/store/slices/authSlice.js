import { createSlice } from '@reduxjs/toolkit';
const initialState = {
  user: {
    id: 'USR-01',
    nombre: 'Abrahan Rodriguez',
    cedula: '28123456',
    correo: 'abrahan@goodvibes.com',
    rol: 'Mesonero',
    telefono: '04145551234'
  },
  isAuthenticated: true,
  usuariosDisponibles: [{
    id: 'USR-01',
    nombre: 'Abrahan Rodriguez',
    cedula: '28123456',
    correo: 'abrahan@goodvibes.com',
    rol: 'Mesonero'
  }, {
    id: 'USR-02',
    nombre: 'Jorge Cabrera',
    cedula: '25456789',
    correo: 'jorge@goodvibes.com',
    rol: 'Administrador'
  }, {
    id: 'USR-03',
    nombre: 'Mariangel Bokor',
    cedula: '27789012',
    correo: 'mariangel@goodvibes.com',
    rol: 'Administrador'
  }, {
    id: 'USR-04',
    nombre: 'Leizer Torrealba',
    cedula: '26345678',
    correo: 'leizer@goodvibes.com',
    rol: 'Cocinero'
  }, {
    id: 'USR-05',
    nombre: 'Santiago Coello',
    cedula: '29012345',
    correo: 'santiago@goodvibes.com',
    rol: 'Mesonero'
  }],
  error: null
};
export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      const found = state.usuariosDisponibles.find(u => u.cedula === action.payload.cedula);
      if (found) {
        state.user = found;
        state.isAuthenticated = true;
        state.error = null;
      } else {
        state.error = 'Cédula no registrada en el personal del restaurante.';
      }
    },
    logout: state => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    cambiarUsuarioActivo: (state, action) => {
      const user = state.usuariosDisponibles.find(u => u.id === action.payload);
      if (user) {
        state.user = user;
        state.isAuthenticated = true;
      }
    }
  }
});
export const {
  login,
  logout,
  cambiarUsuarioActivo
} = authSlice.actions;
export default authSlice.reducer;