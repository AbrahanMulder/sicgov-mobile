import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { HeaderBar } from '../components/HeaderBar';
import { StatusBadge } from '../components/StatusBadge';
import { useTables } from '../hooks/useTables';
import { useTheme } from '../hooks/useTheme';
import { SPACING, FONT_SIZE } from '../config/theme';
import { Ionicons } from '@expo/vector-icons';

export const MesasScreen = () => {
  const navigation = useNavigation();
  const { colors, isDark } = useTheme();
  const {
    areas,
    mesas,
    filtroAreaSeleccionada,
    seleccionarArea
  } = useTables();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <HeaderBar title="Control de Salón y Mesas" subtitle="Distribución física por áreas — Good Vibes" />

      {/* Selector de Áreas */}
      <View style={[styles.areasWrapper, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.areasScroll}>
          <TouchableOpacity
            style={[
              styles.areaPill,
              { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
              filtroAreaSeleccionada === null && {
                backgroundColor: isDark ? colors.accent : colors.primary,
                borderColor: isDark ? colors.accent : colors.primary,
              }
            ]}
            onPress={() => seleccionarArea(null)}
          >
            <Text
              style={[
                styles.areaPillText,
                { color: colors.textSecondary },
                filtroAreaSeleccionada === null && { color: isDark ? '#0f172a' : colors.textLight, fontWeight: '700' }
              ]}
            >
              Todas ({mesas.length})
            </Text>
          </TouchableOpacity>

          {areas.map(area => {
            const isActive = filtroAreaSeleccionada === area.id;
            return (
              <TouchableOpacity
                key={area.id}
                style={[
                  styles.areaPill,
                  { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
                  isActive && {
                    backgroundColor: isDark ? colors.accent : colors.primary,
                    borderColor: isDark ? colors.accent : colors.primary,
                  }
                ]}
                onPress={() => seleccionarArea(area.id)}
              >
                <Text
                  style={[
                    styles.areaPillText,
                    { color: colors.textSecondary },
                    isActive && { color: isDark ? '#0f172a' : colors.textLight, fontWeight: '700' }
                  ]}
                >
                  {area.nombre}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Grid de Mesas */}
      <ScrollView contentContainerStyle={styles.gridContent} showsVerticalScrollIndicator={false}>
        <View style={styles.mesasGrid}>
          {mesas.map(mesa => {
            const isLibre = mesa.estatus === 'Disponible';
            const isOcupada = mesa.estatus === 'Ocupada';

            return (
              <TouchableOpacity
                key={mesa.id}
                style={[
                  styles.mesaCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: isLibre
                      ? (isDark ? 'rgba(52, 211, 153, 0.4)' : '#a7f3d0')
                      : isOcupada
                        ? (isDark ? 'rgba(248, 113, 113, 0.4)' : '#fecaca')
                        : colors.border,
                  }
                ]}
                activeOpacity={0.8}
                onPress={() => {
                  if (isLibre) {
                    navigation.navigate('CrearPedido', {
                      mesaId: mesa.id,
                      mesaNumero: mesa.numero,
                      areaNombre: mesa.areaNombre
                    });
                  } else if (mesa.comandaActivaId) {
                    navigation.navigate('DetallePedido', {
                      pedidoId: mesa.comandaActivaId
                    });
                  }
                }}
              >
                <View style={styles.mesaCardHeader}>
                  <View style={[styles.numeroCircle, { backgroundColor: colors.surfaceAlt }]}>
                    <Text style={[styles.numeroText, { color: isDark ? colors.accent : colors.primary }]}>
                      #{mesa.numero}
                    </Text>
                  </View>
                  <StatusBadge status={mesa.estatus} />
                </View>

                <Text style={[styles.mesaArea, { color: colors.textMuted }]}>{mesa.areaNombre}</Text>

                <View style={styles.mesaInfoRow}>
                  <Ionicons name="people-outline" size={14} color={colors.textSecondary} />
                  <Text style={[styles.mesaCapacidad, { color: colors.textSecondary }]}>
                    {mesa.capacidad} comensales
                  </Text>
                </View>

                {mesa.clienteActual && (
                  <View style={[styles.mesaClienteBox, { backgroundColor: colors.surfaceAlt }]}>
                    <Text style={[styles.mesaClienteLabel, { color: colors.textMuted }]}>Cliente:</Text>
                    <Text style={[styles.mesaClienteNombre, { color: colors.textPrimary }]} numberOfLines={1}>
                      {mesa.clienteActual}
                    </Text>
                  </View>
                )}

                <View style={[styles.mesaActionHint, { borderTopColor: colors.border }]}>
                  <Text style={[styles.mesaActionText, { color: isDark ? colors.accent : colors.primary }]}>
                    {isLibre ? '+ Abrir Comanda' : isOcupada ? 'Ver Pedido ➔' : 'Reservada'}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  areasWrapper: {
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
  },
  areasScroll: {
    paddingHorizontal: SPACING.md,
    gap: SPACING.xs,
  },
  areaPill: {
    paddingVertical: SPACING.xs + 2,
    paddingHorizontal: SPACING.md,
    borderRadius: 20,
    borderWidth: 1,
  },
  areaPillText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
  },
  gridContent: {
    padding: SPACING.md,
    paddingBottom: 40,
  },
  mesasGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    justifyContent: 'space-between',
  },
  mesaCard: {
    width: '48%',
    borderRadius: 14,
    padding: SPACING.md,
    borderWidth: 1.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  mesaCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  numeroCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  numeroText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
  },
  mesaArea: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '500',
    marginBottom: SPACING.xs,
  },
  mesaInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: SPACING.sm,
  },
  mesaCapacidad: {
    fontSize: FONT_SIZE.xs,
  },
  mesaClienteBox: {
    padding: SPACING.xs,
    borderRadius: 6,
    marginBottom: SPACING.sm,
  },
  mesaClienteLabel: {
    fontSize: 9,
    textTransform: 'uppercase',
  },
  mesaClienteNombre: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
  },
  mesaActionHint: {
    borderTopWidth: 1,
    paddingTop: SPACING.xs,
    alignItems: 'center',
  },
  mesaActionText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
  },
});
