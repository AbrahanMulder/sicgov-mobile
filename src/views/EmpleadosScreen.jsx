import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { ModuleLayout } from '../components/ModuleLayout';
import { StatCard } from '../components/StatCard';
import { SearchBar } from '../components/SearchBar';
import { FilterPills } from '../components/FilterPills';
import { StatusBadge } from '../components/StatusBadge';
import { EmptyState } from '../components/EmptyState';
import { CustomButton } from '../components/CustomButton';
import { useEmpleados } from '../hooks/useEmpleados';
import { useSearch } from '../hooks/useSearch';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { SPACING, FONT_SIZE } from '../config/theme';

const CAMPOS = ['nombre', 'cedula', 'cargo', 'correo'];

export const EmpleadosScreen = () => {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isAdmin } = useAuth();
  const { empleados, activos, inactivos, alternarEstatus } = useEmpleados();
  const { texto, setTexto, filtro, setFiltro, resultados } = useSearch(empleados, CAMPOS, 'estatus');

  return (
    <ModuleLayout
      title="Personal"
      subtitle="Gestión de empleados"
      actionIcon="person-add"
      onAction={() => navigation.navigate('EmpleadoForm')}
    >
      <View style={styles.row}>
        <StatCard
          title="Activos"
          value={activos}
          subtitle="En nómina"
          accentColor={colors.success}
          icon={<Ionicons name="people" size={18} color={colors.success} />}
        />
        <StatCard
          title="Inactivos"
          value={inactivos}
          subtitle="Fuera de servicio"
          accentColor={colors.danger}
          icon={<Ionicons name="person-remove" size={18} color={colors.danger} />}
        />
      </View>

      <SearchBar value={texto} onChangeText={setTexto} placeholder="Buscar por nombre, cédula o cargo" />
      <FilterPills options={['Todos', 'Activo', 'Inactivo']} value={filtro} onChange={setFiltro} />

      <View style={styles.list}>
        {resultados.length === 0 ? (
          <EmptyState icon="people-outline" message="No se encontraron empleados con ese criterio." />
        ) : (
          resultados.map(emp => (
            <View key={emp.id} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={styles.cardTop}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.name, { color: colors.textPrimary }]}>{emp.nombre}</Text>
                  <Text style={[styles.cargo, { color: colors.accent }]}>{emp.cargo}</Text>
                </View>
                <StatusBadge status={emp.estatus} />
              </View>
              <Text style={[styles.detail, { color: colors.textSecondary }]}>C.I: {emp.cedula} • {emp.telefono}</Text>
              <Text style={[styles.detail, { color: colors.textSecondary }]}>{emp.correo}</Text>
              <Text style={[styles.detail, { color: colors.textMuted }]}>Ingreso: {emp.fechaIngreso}</Text>

              <View style={styles.actions}>
                <CustomButton
                  title="Solicitar permiso"
                  variant="outline"
                  style={styles.actionBtn}
                  textStyle={styles.actionText}
                  onPress={() => navigation.navigate('PermisoForm', { empleadoId: emp.id })}
                />
                {isAdmin && (
                  <CustomButton
                    title={emp.estatus === 'Activo' ? 'Desactivar' : 'Activar'}
                    variant={emp.estatus === 'Activo' ? 'danger' : 'success'}
                    style={styles.actionBtn}
                    textStyle={styles.actionText}
                    onPress={() => alternarEstatus(emp.id)}
                  />
                )}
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
  cardTop: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.xs },
  name: { fontSize: FONT_SIZE.md, fontWeight: '800' },
  cargo: { fontSize: FONT_SIZE.xs, fontWeight: '700', textTransform: 'uppercase' },
  detail: { fontSize: FONT_SIZE.xs, marginTop: 2 },
  actions: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.md },
  actionBtn: { flex: 1, paddingVertical: SPACING.sm },
  actionText: { fontSize: FONT_SIZE.sm },
});
