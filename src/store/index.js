import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import authReducer from './slices/authSlice';
import mesasReducer from './slices/mesasSlice';
import menuReducer from './slices/menuSlice';
import pedidosReducer from './slices/pedidosSlice';
import reservacionesReducer from './slices/reservacionesSlice';
import themeReducer from './slices/themeSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    mesas: mesasReducer,
    menu: menuReducer,
    pedidos: pedidosReducer,
    reservaciones: reservacionesReducer,
    theme: themeReducer,
  },
});

export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;
