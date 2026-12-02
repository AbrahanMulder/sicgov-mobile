import { useAppDispatch, useAppSelector } from '../store';
import {
  login,
  logout,
  limpiarErrorAuth,
  solicitarRecuperacion,
  verificarCodigoRecuperacion,
  restablecerClave,
  reiniciarRecuperacion,
} from '../store/slices/authSlice';
import { generarCodigoRecuperacion } from '../security/credentials';

// Custom Hook: encapsula la autenticación simulada y la recuperación de contraseña.
export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, usuariosDisponibles, error, recuperacion } = useAppSelector(
    state => state.auth
  );

  const iniciarSesion = ({ correo, clave }) => dispatch(login({ correo, clave }));
  const cerrarSesion = () => dispatch(logout());
  const limpiarError = () => dispatch(limpiarErrorAuth());

  // Recuperación en 3 pasos (igual que la web): correo -> código -> nueva contraseña.
  const enviarCodigo = correo => dispatch(solicitarRecuperacion(correo, generarCodigoRecuperacion()));
  const verificarCodigo = codigo => dispatch(verificarCodigoRecuperacion(codigo));
  const cambiarClave = clave => dispatch(restablecerClave(clave));
  const reiniciarRecuperacionClave = () => dispatch(reiniciarRecuperacion());

  return {
    user,
    isAuthenticated,
    usuariosDisponibles,
    error,
    recuperacion,
    isAdmin: user?.rol === 'Administrador',
    isMesonero: user?.rol === 'Mesonero',
    isCocinero: user?.rol === 'Cocinero',
    iniciarSesion,
    cerrarSesion,
    limpiarError,
    enviarCodigo,
    verificarCodigo,
    cambiarClave,
    reiniciarRecuperacionClave,
  };
};
