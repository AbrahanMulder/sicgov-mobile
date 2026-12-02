import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import authReducer from './slices/authSlice';
import mesasReducer from './slices/mesasSlice';
import menuReducer from './slices/menuSlice';
import pedidosReducer from './slices/pedidosSlice';
import reservacionesReducer from './slices/reservacionesSlice';
import themeReducer from './slices/themeSlice';
import empleadosReducer from './slices/empleadosSlice';
import permisosReducer from './slices/permisosSlice';
import insumosReducer from './slices/insumosSlice';
import asistenciaReducer from './slices/asistenciaSlice';
import promocionesReducer from './slices/promocionesSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    mesas: mesasReducer,
    menu: menuReducer,
    pedidos: pedidosReducer,
    reservaciones: reservacionesReducer,
    theme: themeReducer,
    empleados: empleadosReducer,
    permisos: permisosReducer,
    insumos: insumosReducer,
    asistencia: asistenciaReducer,
    promociones: promocionesReducer,
  },
});

export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;
