import { createSlice } from '@reduxjs/toolkit';
import { CLAVE_DEMO, normalizarCorreo, coincideClave } from '../../security/credentials';

const usuarios = [
  { id: 'USR-01', nombre: 'Abrahan Rodriguez', cedula: 'V-28123456', correo: 'abrahan@goodvibes.com', rol: 'Mesonero', telefono: '0414-5551234' },
  { id: 'USR-02', nombre: 'Jorge Cabrera', cedula: 'V-25456789', correo: 'jorge@goodvibes.com', rol: 'Administrador', telefono: '0424-5552345' },
  { id: 'USR-03', nombre: 'Mariangel Bokor', cedula: 'V-27789012', correo: 'mariangel@goodvibes.com', rol: 'Administrador', telefono: '0412-5553456' },
  { id: 'USR-04', nombre: 'Leizer Torrealba', cedula: 'V-26345678', correo: 'leizer@goodvibes.com', rol: 'Cocinero', telefono: '0416-5554567' },
  { id: 'USR-05', nombre: 'Santiago Coello', cedula: 'V-29012345', correo: 'santiago@goodvibes.com', rol: 'Mesonero', telefono: '0426-5555678' },
].map(u => ({ ...u, clave: CLAVE_DEMO }));

const recuperacionInicial = { etapa: 'correo', correo: '', codigo: '', error: null };

const initialState = {
  user: null,
  isAuthenticated: false,
  usuariosDisponibles: usuarios,
  error: null,
  recuperacion: recuperacionInicial,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      const { correo, clave } = action.payload;
      const found = state.usuariosDisponibles.find(
        u => u.correo === normalizarCorreo(correo)
      );
      if (found && coincideClave(found.clave, clave)) {
        state.user = found;
        state.isAuthenticated = true;
        state.error = null;
      } else {
        state.error = 'Correo o contraseña incorrectos.';
      }
    },
    logout: state => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    limpiarErrorAuth: state => {
      state.error = null;
    },
    // Paso 1: valida que el correo exista y "envía" el código (el código lo genera el hook).
    solicitarRecuperacion: {
      reducer: (state, action) => {
        const correo = normalizarCorreo(action.payload.correo);
        const existe = state.usuariosDisponibles.some(u => u.correo === correo);
        if (!existe) {
          state.recuperacion.error = 'No se encontró un usuario con ese correo electrónico.';
          return;
        }
        state.recuperacion = { etapa: 'codigo', correo, codigo: action.payload.codigo, error: null };
      },
      prepare: (correo, codigo) => ({ payload: { correo, codigo } }),
    },
    // Paso 2: compara el código ingresado.
    verificarCodigoRecuperacion: (state, action) => {
      if (action.payload === state.recuperacion.codigo) {
        state.recuperacion.etapa = 'clave';
        state.recuperacion.error = null;
      } else {
        state.recuperacion.error = 'El código ingresado es incorrecto o ha expirado.';
      }
    },
    // Paso 3: guarda la nueva contraseña.
    restablecerClave: (state, action) => {
      const user = state.usuariosDisponibles.find(u => u.correo === state.recuperacion.correo);
      if (user) {
        user.clave = action.payload;
        state.recuperacion = { ...recuperacionInicial, etapa: 'listo', correo: user.correo };
      }
    },
    reiniciarRecuperacion: state => {
      state.recuperacion = recuperacionInicial;
    },
  },
});

export const {
  login,
  logout,
  limpiarErrorAuth,
  solicitarRecuperacion,
  verificarCodigoRecuperacion,
  restablecerClave,
  reiniciarRecuperacion,
} = authSlice.actions;
export default authSlice.reducer;
