import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BottomTabNavigator } from './BottomTabNavigator';
import { PedidoFormScreen } from '../views/PedidoFormScreen';
import { DetallePedidoScreen } from '../views/DetallePedidoScreen';
import { ReservacionFormScreen } from '../views/ReservacionFormScreen';
import { useTheme } from '../hooks/useTheme';

const Stack = createNativeStackNavigator();

export const AppNavigator = () => {
  const { colors, isDark } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.surface,
        },
        headerTintColor: colors.textPrimary,
        headerTitleStyle: {
          fontWeight: '700',
          color: colors.textPrimary,
        },
        headerShadowVisible: false,
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      {/* Navegación Base con Pestañas Inferiores */}
      <Stack.Screen
        name="MainTabs"
        component={BottomTabNavigator}
        options={{ headerShown: false }}
      />

      {/* Pantallas Modales / de Flujo Específico */}
      <Stack.Screen
        name="CrearPedido"
        component={PedidoFormScreen}
        options={{
          title: 'Nueva Comanda',
          presentation: 'card',
        }}
      />

      <Stack.Screen
        name="DetallePedido"
        component={DetallePedidoScreen}
        options={{
          title: 'Detalle de Comanda',
          presentation: 'card',
        }}
      />

      <Stack.Screen
        name="CrearReservacion"
        component={ReservacionFormScreen}
        options={{
          title: 'Nueva Reservación',
          presentation: 'card',
        }}
      />
    </Stack.Navigator>
  );
};
