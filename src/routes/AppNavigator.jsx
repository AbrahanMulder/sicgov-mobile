import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BottomTabNavigator } from './BottomTabNavigator';
import { LoginScreen } from '../views/LoginScreen';
import { RecuperarClaveScreen } from '../views/RecuperarClaveScreen';
import { PedidoFormScreen } from '../views/PedidoFormScreen';
import { DetallePedidoScreen } from '../views/DetallePedidoScreen';
import { ReservacionFormScreen } from '../views/ReservacionFormScreen';
import { PerfilScreen } from '../views/PerfilScreen';
import { EmpleadosScreen } from '../views/EmpleadosScreen';
import { EmpleadoFormScreen } from '../views/EmpleadoFormScreen';
import { PermisosScreen } from '../views/PermisosScreen';
import { PermisoFormScreen } from '../views/PermisoFormScreen';
import { InsumosScreen } from '../views/InsumosScreen';
import { InsumoFormScreen } from '../views/InsumoFormScreen';
import { AsistenciaScreen } from '../views/AsistenciaScreen';
import { AsistenciaFormScreen } from '../views/AsistenciaFormScreen';
import { PromocionesScreen } from '../views/PromocionesScreen';
import { PromocionFormScreen } from '../views/PromocionFormScreen';
import { useTheme } from '../hooks/useTheme';
import { useAuth } from '../hooks/useAuth';

const Stack = createNativeStackNavigator();

const SIN_CABECERA = { headerShown: false };

export const AppNavigator = () => {
  const { colors } = useTheme();
  const { isAuthenticated } = useAuth();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.textPrimary,
        headerTitleStyle: { fontWeight: '700', color: colors.textPrimary },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      {!isAuthenticated ? (
        // Flujo público: inicio de sesión y recuperación de contraseña
        <>
          <Stack.Screen name="Login" component={LoginScreen} options={SIN_CABECERA} />
          <Stack.Screen name="RecuperarClave" component={RecuperarClaveScreen} options={SIN_CABECERA} />
        </>
      ) : (
        // Flujo privado: requiere sesión iniciada
        <>
          <Stack.Screen name="MainTabs" component={BottomTabNavigator} options={SIN_CABECERA} />

          {/* Pantallas transaccionales */}
          <Stack.Screen name="CrearPedido" component={PedidoFormScreen} options={SIN_CABECERA} />
          <Stack.Screen
            name="DetallePedido"
            component={DetallePedidoScreen}
            options={{ title: 'Detalle de Comanda' }}
          />
          <Stack.Screen name="CrearReservacion" component={ReservacionFormScreen} options={SIN_CABECERA} />

          {/* Perfil de usuario */}
          <Stack.Screen name="Perfil" component={PerfilScreen} options={SIN_CABECERA} />

          {/* Módulos por integrante del equipo (cada uno con listado + formulario) */}
          <Stack.Screen name="Empleados" component={EmpleadosScreen} options={SIN_CABECERA} />
          <Stack.Screen name="EmpleadoForm" component={EmpleadoFormScreen} options={SIN_CABECERA} />
          <Stack.Screen name="Permisos" component={PermisosScreen} options={SIN_CABECERA} />
          <Stack.Screen name="PermisoForm" component={PermisoFormScreen} options={SIN_CABECERA} />
          <Stack.Screen name="Insumos" component={InsumosScreen} options={SIN_CABECERA} />
          <Stack.Screen name="InsumoForm" component={InsumoFormScreen} options={SIN_CABECERA} />
          <Stack.Screen name="Asistencia" component={AsistenciaScreen} options={SIN_CABECERA} />
          <Stack.Screen name="AsistenciaForm" component={AsistenciaFormScreen} options={SIN_CABECERA} />
          <Stack.Screen name="Promociones" component={PromocionesScreen} options={SIN_CABECERA} />
          <Stack.Screen name="PromocionForm" component={PromocionFormScreen} options={SIN_CABECERA} />
        </>
      )}
    </Stack.Navigator>
  );
};
