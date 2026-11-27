import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { HeaderBar } from '../components/HeaderBar';
import { StatCard } from '../components/StatCard';
import { StatusBadge } from '../components/StatusBadge';
import { useOrders } from '../hooks/useOrders';
import { useTables } from '../hooks/useTables';
import { useTheme } from '../hooks/useTheme';
import { useAppSelector } from '../store';
import { SPACING, FONT_SIZE } from '../config/theme';
import { Ionicons } from '@expo/vector-icons';

export const HomeScreen = () => {
  const navigation = useNavigation();
  const { colors, isDark } = useTheme();
  const { pedidosActivos } = useOrders();
  const { mesasDisponibles, totalMesas, mesasOcupadas } = useTables();
  const reservaciones = useAppSelector(state => state.reservaciones.reservaciones);
  const totalReservas = reservaciones.filter(r => r.estatus === 'Confirmada').length;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <HeaderBar title="Dashboard General" subtitle="Good Vibes Tapas & Bar — SICGOV" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* KPI Cards */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Métricas en Tiempo Real</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statsRow}>
            <StatCard
              title="Mesas Libres"
              value={`${mesasDisponibles}/${totalMesas}`}
              subtitle="En todas las áreas"
              accentColor={colors.success}
              icon={<Ionicons name="restaurant" size={18} color={colors.success} />}
            />
            <StatCard
              title="Mesas Ocupadas"
              value={mesasOcupadas}
              subtitle="Comensales en sala"
              accentColor={colors.danger}
              icon={<Ionicons name="people" size={18} color={colors.danger} />}
            />
          </View>
          <View style={styles.statsRow}>
            <StatCard
              title="Comandas Activas"
              value={pedidosActivos.length}
              subtitle="En cocina y barra"
              accentColor={colors.warning}
              icon={<Ionicons name="receipt" size={18} color={colors.warning} />}
            />
            <StatCard
              title="Reservas Hoy"
              value={totalReservas}
              subtitle="Confirmadas"
              accentColor={colors.info}
              icon={<Ionicons name="calendar" size={18} color={colors.info} />}
            />
          </View>
        </View>

        {/* Quick Actions */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Acciones Rápidas</Text>
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={[
              styles.actionBtn,
              {
                backgroundColor: isDark ? colors.surfaceAlt : colors.primary,
                borderWidth: isDark ? 1 : 0,
                borderColor: colors.border,
              }
            ]}
            onPress={() => navigation.navigate('CrearPedido', {})}
          >
            <Ionicons name="add-circle" size={24} color={colors.accent} />
            <Text style={[styles.actionBtnText, { color: colors.textLight }]}>Nueva Comanda</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.actionBtn,
              {
                backgroundColor: isDark ? colors.surface : colors.secondary,
                borderWidth: isDark ? 1 : 0,
                borderColor: colors.border,
              }
            ]}
            onPress={() => navigation.navigate('CrearReservacion')}
          >
            <Ionicons name="calendar-outline" size={24} color={isDark ? colors.accent : colors.textLight} />
            <Text style={[styles.actionBtnText, { color: colors.textLight }]}>Agendar Reserva</Text>
          </TouchableOpacity>
        </View>

        {/* Comandas Recientes */}
        <View style={styles.recentHeader}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary, marginBottom: 0 }]}>
            Comandas en Curso
          </Text>
          <Text style={[styles.badgeCount, { color: colors.accent }]}>
            {pedidosActivos.length} en proceso
          </Text>
        </View>

        {pedidosActivos.length === 0 ? (
          <View style={[styles.emptyBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Ionicons name="checkmark-done-circle" size={40} color={colors.success} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No hay pedidos pendientes en este momento.
            </Text>
          </View>
        ) : (
          pedidosActivos.map(pedido => (
            <TouchableOpacity
              key={pedido.id}
              style={[
                styles.pedidoCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  shadowOpacity: isDark ? 0.25 : 0.06,
                }
              ]}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('DetallePedido', { pedidoId: pedido.id })}
            >
              <View style={styles.pedidoHeader}>
                <View>
                  <Text style={[styles.pedidoTitle, { color: colors.textPrimary }]}>
                    Mesa #{pedido.mesaNumero} — {pedido.areaNombre}
                  </Text>
                  <Text style={[styles.pedidoCliente, { color: colors.textSecondary }]}>
                    Cliente: {pedido.clienteNombre}
                  </Text>
                </View>
                <StatusBadge status={pedido.estatus} />
              </View>

              <View style={[styles.pedidoDivider, { backgroundColor: colors.border }]} />

              <View style={styles.pedidoFooter}>
                <Text style={[styles.pedidoItemsCount, { color: colors.textMuted }]}>
                  {pedido.items.reduce((acc, i) => acc + i.cantidad, 0)} platillos / bebidas
                </Text>
                <Text style={[styles.pedidoTotal, { color: isDark ? colors.accent : colors.primary }]}>
                  ${pedido.total.toFixed(2)}
                </Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.md,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statsGrid: {
    marginBottom: SPACING.lg,
  },
  statsRow: {
    flexDirection: 'row',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
    borderRadius: 12,
    gap: SPACING.sm,
    elevation: 3,
  },
  actionBtnText: {
    fontWeight: '700',
    fontSize: FONT_SIZE.sm,
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  badgeCount: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
  },
  emptyBox: {
    padding: SPACING.xl,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    gap: SPACING.sm,
  },
  emptyText: {
    fontSize: FONT_SIZE.sm,
    textAlign: 'center',
  },
  pedidoCard: {
    borderRadius: 14,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  pedidoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  pedidoTitle: {
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  pedidoCliente: {
    fontSize: FONT_SIZE.xs,
    marginTop: 2,
  },
  pedidoDivider: {
    height: 1,
    marginVertical: SPACING.sm,
  },
  pedidoFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pedidoItemsCount: {
    fontSize: FONT_SIZE.xs,
  },
  pedidoTotal: {
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
});
