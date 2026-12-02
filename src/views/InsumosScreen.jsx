import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { ModuleLayout } from '../components/ModuleLayout';
import { StatCard } from '../components/StatCard';
import { SearchBar } from '../components/SearchBar';
import { FilterPills } from '../components/FilterPills';
import { StatusBadge } from '../components/StatusBadge';
import { EmptyState } from '../components/EmptyState';
import { useInsumos } from '../hooks/useInsumos';
import { useSearch } from '../hooks/useSearch';
import { useTheme } from '../hooks/useTheme';
import { CATEGORIAS_INSUMO } from '../store/slices/insumosSlice';
import { SPACING, FONT_SIZE } from '../config/theme';

const CAMPOS = ['nombre', 'proveedor', 'categoria'];

export const InsumosScreen = () => {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { insumos, bajoStock, entrada, salida } = useInsumos();
  const { texto, setTexto, filtro, setFiltro, resultados } = useSearch(insumos, CAMPOS, 'categoria');

  return (
    <ModuleLayout
      title="Inventario"
      subtitle="Insumos y alertas de reposición"
      actionIcon="add"
      onAction={() => navigation.navigate('InsumoForm')}
    >
      <View style={styles.row}>
        <StatCard
          title="Insumos"
          value={insumos.length}
          subtitle="Registrados"
          accentColor={colors.info}
          icon={<Ionicons name="cube" size={18} color={colors.info} />}
        />
        <StatCard
          title="Bajo stock"
          value={bajoStock}
          subtitle="Requieren reposición"
          accentColor={colors.danger}
          icon={<Ionicons name="warning" size={18} color={colors.danger} />}
        />
      </View>

      <SearchBar value={texto} onChangeText={setTexto} placeholder="Buscar insumo o proveedor" />
      <FilterPills options={['Todos', ...CATEGORIAS_INSUMO]} value={filtro} onChange={setFiltro} />

      <View style={styles.list}>
        {resultados.length === 0 ? (
          <EmptyState icon="cube-outline" message="No se encontraron insumos con ese criterio." />
        ) : (
          resultados.map(i => (
            <View key={i.id} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={styles.top}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.name, { color: colors.textPrimary }]}>{i.nombre}</Text>
                  <Text style={[styles.detail, { color: colors.textSecondary }]}>
                    {i.categoria} • {i.proveedor}
                  </Text>
                </View>
                <StatusBadge status={i.estatus} />
              </View>

              <View style={styles.stockRow}>
                <Text style={[styles.min, { color: colors.textMuted }]}>Mínimo: {i.stockMinimo} {i.unidad}</Text>
                <View style={[styles.stepper, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
                  <TouchableOpacity style={styles.stepBtn} onPress={() => salida(i.id)} disabled={i.stock === 0}>
                    <Ionicons name="remove" size={18} color={i.stock === 0 ? colors.textMuted : colors.textPrimary} />
                  </TouchableOpacity>
                  <Text style={[styles.stock, { color: colors.textPrimary }]}>{i.stock} {i.unidad}</Text>
                  <TouchableOpacity style={styles.stepBtn} onPress={() => entrada(i.id)}>
                    <Ionicons name="add" size={18} color={colors.accent} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))
        )}
      </View>
    </ModuleLayout>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.md },
  list: { marginTop: SPACING.md, gap: SPACING.sm },
  card: { padding: SPACING.md, borderRadius: 14, borderWidth: 1 },
  top: { flexDirection: 'row', alignItems: 'center' },
  name: { fontSize: FONT_SIZE.md, fontWeight: '800' },
  detail: { fontSize: FONT_SIZE.xs, marginTop: 2 },
  stockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
  },
  min: { fontSize: FONT_SIZE.xs, fontWeight: '600' },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
  },
  stepBtn: { padding: SPACING.sm },
  stock: { minWidth: 64, textAlign: 'center', fontSize: FONT_SIZE.md, fontWeight: '800' },
});
