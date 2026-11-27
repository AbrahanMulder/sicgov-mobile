import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { HeaderBar } from '../components/HeaderBar';
import { StatusBadge } from '../components/StatusBadge';
import { useAppDispatch, useAppSelector } from '../store';
import { cambiarEstatusReservacion } from '../store/slices/reservacionesSlice';
import { useTheme } from '../hooks/useTheme';
import { SPACING, FONT_SIZE } from '../config/theme';
import { Ionicons } from '@expo/vector-icons';

export const ReservacionesScreen = () => {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const { colors, isDark } = useTheme();
  const reservaciones = useAppSelector(state => state.reservaciones.reservaciones);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <HeaderBar title="Agenda de Reservaciones" subtitle="Control de reservas — Good Vibes" />

      <View style={[styles.actionBar, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <Text style={[styles.countText, { color: colors.textSecondary }]}>
          {reservaciones.length} reservaciones registradas
        </Text>
        <TouchableOpacity
          style={[styles.addBtn, { backgroundColor: isDark ? colors.accent : colors.primary }]}
          onPress={() => navigation.navigate('CrearReservacion')}
        >
          <Ionicons name="add" size={18} color={isDark ? '#0f172a' : colors.textLight} />
          <Text style={[styles.addBtnText, { color: isDark ? '#0f172a' : colors.textLight }]}>
            Nueva Reserva
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>
        {reservaciones.map(res => (
          <View
            key={res.id}
            style={[
              styles.card,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                shadowOpacity: isDark ? 0.25 : 0.05,
              }
            ]}
          >
            <View style={styles.cardHeader}>
              <View>
                <Text style={[styles.cliente, { color: colors.textPrimary }]}>{res.clienteNombre}</Text>
                <Text style={[styles.cedula, { color: colors.textMuted }]}>
                  C.I: {res.clienteCedula} | Tel: {res.telefono}
                </Text>
              </View>
              <StatusBadge status={res.estatus} />
            </View>

            <View style={[styles.detailsRow, { backgroundColor: colors.surfaceAlt }]}>
              <View style={styles.detailItem}>
                <Ionicons name="calendar-outline" size={14} color={colors.accent} />
                <Text style={[styles.detailText, { color: colors.textPrimary }]}>{res.fecha}</Text>
              </View>

              <View style={styles.detailItem}>
                <Ionicons name="time-outline" size={14} color={colors.accent} />
                <Text style={[styles.detailText, { color: colors.textPrimary }]}>{res.hora}</Text>
              </View>

              <View style={styles.detailItem}>
                <Ionicons name="people-outline" size={14} color={colors.accent} />
                <Text style={[styles.detailText, { color: colors.textPrimary }]}>{res.personas} comensales</Text>
              </View>
            </View>

            <Text style={[styles.areaText, { color: colors.textSecondary }]}>
              Área asignada: {res.areaNombre}
            </Text>
            {res.notas && (
              <Text style={[styles.notasText, { color: colors.textMuted }]}>
                Notas: "{res.notas}"
              </Text>
            )}

            <View style={[styles.actionsFooter, { borderTopColor: colors.border }]}>
              {res.estatus === 'Pendiente' && (
                <TouchableOpacity
                  style={[styles.btnAction, { backgroundColor: colors.success }]}
                  onPress={() => dispatch(cambiarEstatusReservacion({ id: res.id, estatus: 'Confirmada' }))}
                >
                  <Text style={[styles.btnActionText, { color: colors.textLight }]}>Confirmar</Text>
                </TouchableOpacity>
              )}

              {res.estatus !== 'Cancelada' && (
                <TouchableOpacity
                  style={[styles.btnAction, { backgroundColor: colors.danger }]}
                  onPress={() => dispatch(cambiarEstatusReservacion({ id: res.id, estatus: 'Cancelada' }))}
                >
                  <Text style={[styles.btnActionText, { color: colors.textLight }]}>Cancelar</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  actionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
    borderBottomWidth: 1,
  },
  countText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.xs + 2,
    paddingHorizontal: SPACING.sm + 4,
    borderRadius: 8,
    gap: 4,
  },
  addBtnText: {
    fontWeight: '700',
    fontSize: FONT_SIZE.xs,
  },
  listContent: {
    padding: SPACING.md,
    paddingBottom: 40,
    gap: SPACING.md,
  },
  card: {
    borderRadius: 14,
    padding: SPACING.md,
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },
  cliente: {
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  cedula: {
    fontSize: FONT_SIZE.xs,
    marginTop: 2,
  },
  detailsRow: {
    flexDirection: 'row',
    padding: SPACING.sm,
    borderRadius: 8,
    gap: SPACING.md,
    marginVertical: SPACING.xs,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
  },
  areaText: {
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.xs,
    fontWeight: '600',
  },
  notasText: {
    fontSize: FONT_SIZE.xs,
    fontStyle: 'italic',
    marginTop: 2,
  },
  actionsFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: SPACING.sm,
    marginTop: SPACING.md,
    borderTopWidth: 1,
    paddingTop: SPACING.sm,
  },
  btnAction: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  btnActionText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
  },
});
