import { useAppDispatch, useAppSelector } from '../store';
import { login, logout, cambiarUsuarioActivo } from '../store/slices/authSlice';
export const useAuth = () => {
  const dispatch = useAppDispatch();
  const {
    user,
    isAuthenticated,
    usuariosDisponibles,
    error
  } = useAppSelector(state => state.auth);
  const iniciarSesion = cedula => {
    dispatch(login({
      cedula
    }));
  };
  const cerrarSesion = () => {
    dispatch(logout());
  };
  const seleccionarUsuario = usuarioId => {
    dispatch(cambiarUsuarioActivo(usuarioId));
  };
  const isAdmin = user?.rol === 'Administrador';
  const isMesonero = user?.rol === 'Mesonero';
  const isCocinero = user?.rol === 'Cocinero';
  return {
    user,
    isAuthenticated,
    usuariosDisponibles,
    error,
    isAdmin,
    isMesonero,
    isCocinero,
    iniciarSesion,
    cerrarSesion,
    seleccionarUsuario
  };
};