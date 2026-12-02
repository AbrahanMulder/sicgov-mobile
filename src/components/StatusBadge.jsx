import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { FONT_SIZE, SPACING } from '../config/theme';

export const StatusBadge = ({ status, style }) => {
  const { colors, isDark } = useTheme();

  const getBadgeColors = () => {
    switch (status) {
      case 'Disponible':
      case 'Listo':
      case 'Entregado':
      case 'Confirmada':
      case 'Activo':
      case 'Activa':
      case 'Aprobado':
      case 'Presente':
        return {
          bg: isDark ? 'rgba(52, 211, 153, 0.18)' : colors.successLight,
          text: colors.success,
        };
      case 'Preparando':
      case 'Pendiente':
      case 'Tarde':
        return {
          bg: isDark ? 'rgba(251, 191, 36, 0.18)' : colors.warningLight,
          text: colors.warning,
        };
      case 'Ocupada':
      case 'Cancelado':
      case 'Cancelada':
      case 'Rechazado':
      case 'Ausente':
      case 'Inactivo':
      case 'Vencida':
      case 'Bajo stock':
        return {
          bg: isDark ? 'rgba(248, 113, 113, 0.18)' : colors.dangerLight,
          text: colors.danger,
        };
      case 'Reservada':
        return {
          bg: isDark ? 'rgba(96, 165, 250, 0.18)' : colors.infoLight,
          text: colors.info,
        };
      case 'Pagado':
        return {
          bg: isDark ? 'rgba(129, 140, 248, 0.2)' : '#e0e7ff',
          text: isDark ? '#a5b4fc' : '#4338ca',
        };
      default:
        return {
          bg: colors.surfaceAlt,
          text: colors.textSecondary,
        };
    }
  };

  const { bg, text } = getBadgeColors();

  return (
    <View style={[styles.badge, { backgroundColor: bg }, style]}>
      <View style={[styles.dot, { backgroundColor: text }]} />
      <Text style={[styles.text, { color: text }]}>{status}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    borderRadius: 20,
    gap: 5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  text: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});
