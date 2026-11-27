import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useOrders } from '../hooks/useOrders';
import { useTables } from '../hooks/useTables';
import { useTheme } from '../hooks/useTheme';
import { StatusBadge } from '../components/StatusBadge';
import { CustomButton } from '../components/CustomButton';
import { SPACING, FONT_SIZE, BORDER_RADIUS } from '../config/theme';

export const DetallePedidoScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { colors, isDark } = useTheme();
  const { pedidoId } = route.params;
  const { pedidos, avanzarEstadoComanda, cobrarYLiberarMesa } = useOrders();
  const { desocuparMesa } = useTables();

  const pedido = pedidos.find(p => p.id === pedidoId);

  if (!pedido) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.textMuted }]}>
          No se encontró el pedido solicitado.
        </Text>
        <CustomButton
          title="Volver"
          variant="outline"
          onPress={() => navigation.goBack()}
          style={{ marginTop: SPACING.md }}
        />
      </View>
    );
  }

  const handleNextStatus = () => {
    switch (pedido.estatus) {
      case 'Pendiente':
        avanzarEstadoComanda(pedido.id, 'Preparando');
        Alert.alert('Estado Actualizado', 'La comanda ha sido enviada a Cocina (Preparando).');
        break;
      case 'Preparando':
        avanzarEstadoComanda(pedido.id, 'Listo');
        Alert.alert('Estado Actualizado', 'El pedido está Listo para servir en mesa.');
        break;
      case 'Listo':
        avanzarEstadoComanda(pedido.id, 'Entregado');
        Alert.alert('Estado Actualizado', 'Pedido marcado como Entregado al cliente.');
        break;
    }
  };

  const handleCobrarYLiberar = () => {
    Alert.alert(
      'Confirmar Cobro',
      `¿Desea registrar el pago total de $${pedido.total.toFixed(2)} y liberar la Mesa ${pedido.mesaNumero}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Cobrar y Finalizar',
          style: 'default',
          onPress: () => {
            cobrarYLiberarMesa(pedido.id, pedido.mesaId);
            Alert.alert(
              '¡Comanda Finalizada!',
              `Mesa ${pedido.mesaNumero} liberada y factura archivada.`,
              [{ text: 'OK', onPress: () => navigation.navigate('MainTabs', { screen: 'InicioTab' }) }]
            );
          }
        }
      ]
    );
  };

  const handleCancelar = () => {
    Alert.alert(
      'Cancelar Comanda',
      '¿Está seguro de que desea cancelar esta comanda?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Sí, Cancelar',
          style: 'destructive',
          onPress: () => {
            avanzarEstadoComanda(pedido.id, 'Cancelado');
            desocuparMesa(pedido.mesaId);
            navigation.goBack();
          }
        }
      ]
    );
  };

  const getWorkflowButton = () => {
    switch (pedido.estatus) {
      case 'Pendiente':
        return (
          <CustomButton
            title="Enviar a Cocina (Preparando)"
            icon={<Ionicons name="restaurant-outline" size={18} color={colors.textLight} style={{ marginRight: 6 }} />}
            variant="primary"
            onPress={handleNextStatus}
            style={styles.actionBtn}
          />
        );
      case 'Preparando':
        return (
          <CustomButton
            title="Marcar como Listo para Servir"
            icon={<Ionicons name="checkmark-circle-outline" size={18} color={isDark ? '#0f172a' : colors.primary} style={{ marginRight: 6 }} />}
            variant="accent"
            onPress={handleNextStatus}
            style={styles.actionBtn}
          />
        );
      case 'Listo':
        return (
          <CustomButton
            title="Marcar como Entregado"
            icon={<Ionicons name="bicycle-outline" size={18} color={colors.textLight} style={{ marginRight: 6 }} />}
            variant="success"
            onPress={handleNextStatus}
            style={styles.actionBtn}
          />
        );
      case 'Entregado':
        return (
          <CustomButton
            title={`Cobrar Factura ($${pedido.total.toFixed(2)}) y Liberar Mesa`}
            icon={<Ionicons name="cash-outline" size={18} color={isDark ? '#0f172a' : colors.primary} style={{ marginRight: 6 }} />}
            variant="accent"
            onPress={handleCobrarYLiberar}
            style={styles.actionBtn}
          />
        );
      case 'Pagado':
        return (
          <View style={[styles.finalizedBox, { backgroundColor: isDark ? 'rgba(52, 211, 153, 0.15)' : '#ecfdf5', borderColor: colors.success }]}>
            <Text style={[styles.finalizedText, { color: colors.success }]}>✓ Factura pagada y mesa liberada</Text>
          </View>
        );
      case 'Cancelado':
        return (
          <View style={[styles.finalizedBox, { backgroundColor: isDark ? 'rgba(239, 68, 68, 0.15)' : 'rgba(239, 68, 68, 0.1)', borderColor: colors.danger }]}>
            <Text style={[styles.finalizedText, { color: colors.danger }]}>✕ Este pedido fue cancelado</Text>
          </View>
        );
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Tarjeta de Encabezado */}
      <View style={[styles.headerCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.orderTitle, { color: colors.textPrimary }]}>
              Comanda #{pedido.id.toUpperCase()}
            </Text>
            <Text style={[styles.orderSubtitle, { color: colors.accent }]}>
              Mesa {pedido.mesaNumero} • {pedido.areaNombre}
            </Text>
          </View>
          <StatusBadge status={pedido.estatus} />
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.infoGrid}>
          <View style={styles.infoCol}>
            <Text style={[styles.infoLabel, { color: colors.textMuted }]}>Cliente</Text>
            <Text style={[styles.infoValue, { color: colors.textPrimary }]}>{pedido.clienteNombre}</Text>
            {pedido.clienteCedula ? (
              <Text style={[styles.infoSub, { color: colors.textMuted }]}>CI: {pedido.clienteCedula}</Text>
            ) : null}
          </View>
          <View style={styles.infoCol}>
            <Text style={[styles.infoLabel, { color: colors.textMuted }]}>Mesonero</Text>
            <Text style={[styles.infoValue, { color: colors.textPrimary }]}>{pedido.meseroNombre}</Text>
            <Text style={[styles.infoSub, { color: colors.textMuted }]}>{pedido.creadoEn}</Text>
          </View>
        </View>
      </View>

      {/* Detalle de Productos */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Platos y Bebidas ({pedido.items.length})
        </Text>
      </View>

      {pedido.items.map((item, index) => {
        const itemSubtotal = item.precioUnitario * item.cantidad;
        return (
          <View
            key={`${item.productoId}-${index}`}
            style={[
              styles.itemRow,
              { backgroundColor: colors.surface, borderColor: colors.border }
            ]}
          >
            <View style={[styles.itemQtyBadge, { backgroundColor: isDark ? 'rgba(251, 191, 36, 0.2)' : colors.accentLight }]}>
              <Text style={[styles.itemQtyText, { color: isDark ? colors.accent : colors.textPrimary }]}>
                {item.cantidad}x
              </Text>
            </View>
            <View style={styles.itemInfo}>
              <Text style={[styles.itemNombre, { color: colors.textPrimary }]}>{item.nombre}</Text>
              <Text style={[styles.itemUnit, { color: colors.textMuted }]}>${item.precioUnitario.toFixed(2)} c/u</Text>
              {item.notas ? (
                <Text style={[styles.itemNote, { color: colors.textSecondary }]}>Nota: {item.notas}</Text>
              ) : null}
            </View>
            <Text style={[styles.itemSubtotal, { color: isDark ? colors.accent : colors.primary }]}>
              ${itemSubtotal.toFixed(2)}
            </Text>
          </View>
        );
      })}

      {/* Resumen de Facturación */}
      <View style={[styles.invoiceCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.invoiceTitle, { color: colors.textSecondary }]}>Resumen de Cuenta</Text>

        <View style={styles.billRow}>
          <Text style={[styles.billLabel, { color: colors.textSecondary }]}>Subtotal</Text>
          <Text style={[styles.billValue, { color: colors.textPrimary }]}>${pedido.subtotal.toFixed(2)}</Text>
        </View>

        <View style={styles.billRow}>
          <Text style={[styles.billLabel, { color: colors.textSecondary }]}>IVA (16%)</Text>
          <Text style={[styles.billValue, { color: colors.textPrimary }]}>${pedido.iva.toFixed(2)}</Text>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.billRow}>
          <Text style={[styles.billTotalLabel, { color: colors.textPrimary }]}>Total a Pagar</Text>
          <Text style={[styles.billTotalValue, { color: colors.success }]}>${pedido.total.toFixed(2)}</Text>
        </View>
      </View>

      {/* Botones de Acción según Flujo */}
      <View style={styles.actionsContainer}>
        {getWorkflowButton()}

        {pedido.estatus === 'Pendiente' && (
          <CustomButton
            title="Cancelar Comanda"
            variant="danger"
            onPress={handleCancelar}
            style={{ marginTop: SPACING.sm }}
          />
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl * 2,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  errorText: {
    fontSize: FONT_SIZE.md,
    textAlign: 'center',
  },
  headerCard: {
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    marginBottom: SPACING.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  orderTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: 'bold',
  },
  orderSubtitle: {
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  divider: {
    height: 1,
    marginVertical: SPACING.sm,
  },
  infoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoCol: {
    flex: 1,
  },
  infoLabel: {
    fontSize: FONT_SIZE.xs,
    textTransform: 'uppercase',
  },
  infoValue: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    marginTop: 2,
  },
  infoSub: {
    fontSize: FONT_SIZE.xs,
    marginTop: 1,
  },
  sectionHeader: {
    marginBottom: SPACING.xs,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.md,
    fontWeight: 'bold',
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.xs,
    borderWidth: 1,
  },
  itemQtyBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.sm,
    marginRight: SPACING.sm,
  },
  itemQtyText: {
    fontWeight: 'bold',
    fontSize: FONT_SIZE.sm,
  },
  itemInfo: {
    flex: 1,
  },
  itemNombre: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
  },
  itemUnit: {
    fontSize: FONT_SIZE.xs,
    marginTop: 1,
  },
  itemNote: {
    fontSize: 10,
    fontStyle: 'italic',
    marginTop: 2,
  },
  itemSubtotal: {
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  invoiceCard: {
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
  },
  invoiceTitle: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: SPACING.sm,
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  billLabel: {
    fontSize: FONT_SIZE.sm,
  },
  billValue: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
  },
  billTotalLabel: {
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  billTotalValue: {
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  actionsContainer: {
    marginTop: SPACING.xs,
  },
  actionBtn: {
    marginBottom: SPACING.xs,
  },
  finalizedBox: {
    borderWidth: 1.5,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
  },
  finalizedText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
});
