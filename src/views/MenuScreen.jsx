import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { HeaderBar } from '../components/HeaderBar';
import { useAppDispatch, useAppSelector } from '../store';
import { setCategoria, toggleDisponibilidad } from '../store/slices/menuSlice';
import { useTheme } from '../hooks/useTheme';
import { SPACING, FONT_SIZE } from '../config/theme';
import { Ionicons } from '@expo/vector-icons';

const CATEGORIAS = ['Todas', 'Tapas', 'Platos Fuertes', 'Bebidas', 'Postres'];

export const MenuScreen = () => {
  const dispatch = useAppDispatch();
  const { colors, isDark } = useTheme();
  const { productos, categoriaSeleccionada } = useAppSelector(state => state.menu);

  const productosFiltrados = categoriaSeleccionada === 'Todas'
    ? productos
    : productos.filter(p => p.categoria === categoriaSeleccionada);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <HeaderBar title="Carta Gastronómica" subtitle="Menú digital Good Vibes Tapas & Bar" />

      {/* Categorías Pills */}
      <View style={[styles.catWrapper, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catScroll}>
          {CATEGORIAS.map(cat => {
            const isActive = categoriaSeleccionada === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.catPill,
                  { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
                  isActive && {
                    backgroundColor: isDark ? colors.accent : colors.primary,
                    borderColor: isDark ? colors.accent : colors.primary,
                  }
                ]}
                onPress={() => dispatch(setCategoria(cat))}
              >
                <Text
                  style={[
                    styles.catPillText,
                    { color: colors.textSecondary },
                    isActive && { color: isDark ? '#0f172a' : colors.textLight, fontWeight: '700' }
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Lista de Productos */}
      <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>
        {productosFiltrados.map(item => (
          <View
            key={item.id}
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
              <View style={styles.titleArea}>
                <Text style={[styles.nombre, { color: colors.textPrimary }]}>{item.nombre}</Text>
                <Text style={[styles.categoriaTag, { color: colors.accent }]}>{item.categoria}</Text>
              </View>
              <Text style={[styles.precio, { color: isDark ? colors.accent : colors.primary }]}>
                ${item.precio.toFixed(2)}
              </Text>
            </View>

            <Text style={[styles.descripcion, { color: colors.textSecondary }]}>{item.descripcion}</Text>

            <View style={[styles.cardFooter, { borderTopColor: colors.border }]}>
              <View style={styles.prepRow}>
                <Ionicons name="time-outline" size={14} color={colors.textMuted} />
                <Text style={[styles.prepText, { color: colors.textMuted }]}>
                  ~{item.tiempoEstimadoMin} mins preparación
                </Text>
              </View>

              <TouchableOpacity
                style={[
                  styles.stockBadge,
                  item.disponible
                    ? { backgroundColor: isDark ? 'rgba(52, 211, 153, 0.2)' : colors.successLight }
                    : { backgroundColor: isDark ? 'rgba(248, 113, 113, 0.2)' : colors.dangerLight }
                ]}
                onPress={() => dispatch(toggleDisponibilidad(item.id))}
              >
                <Text
                  style={[
                    styles.stockText,
                    { color: item.disponible ? colors.success : colors.danger }
                  ]}
                >
                  {item.disponible ? 'Disponible' : 'Agotado'}
                </Text>
              </TouchableOpacity>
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
  catWrapper: {
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
  },
  catScroll: {
    paddingHorizontal: SPACING.md,
    gap: SPACING.xs,
  },
  catPill: {
    paddingVertical: SPACING.xs + 2,
    paddingHorizontal: SPACING.md,
    borderRadius: 20,
    borderWidth: 1,
  },
  catPillText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
  },
  listContent: {
    padding: SPACING.md,
    paddingBottom: 40,
    gap: SPACING.md,
  },
  card: {
    padding: SPACING.md,
    borderRadius: 14,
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
  },
  titleArea: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  nombre: {
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  categoriaTag: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginTop: 2,
  },
  precio: {
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  descripcion: {
    fontSize: FONT_SIZE.xs,
    marginVertical: SPACING.sm,
    lineHeight: 18,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    paddingTop: SPACING.sm,
  },
  prepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  prepText: {
    fontSize: FONT_SIZE.xs,
  },
  stockBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  stockText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});
