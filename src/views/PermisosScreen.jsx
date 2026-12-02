import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ModuleLayout } from '../components/ModuleLayout';
import { SearchBar } from '../components/SearchBar';
import { FilterPills } from '../components/FilterPills';
import { StatusBadge } from '../components/StatusBadge';
import { EmptyState } from '../components/EmptyState';
import { CustomButton } from '../components/CustomButton';
import { usePermisos } from '../hooks/usePermisos';
import { useSearch } from '../hooks/useSearch';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { SPACING, FONT_SIZE } from '../config/theme';

const CAMPOS = ['empleadoNombre', 'tipo', 'motivo'];

export const PermisosScreen = () => {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isAdmin } = useAuth();
  const { permisos, pendientes, aprobar, rechazar } = usePermisos();
  const { texto, setTexto, filtro, setFiltro, resultados } = useSearch(permisos, CAMPOS, 'estatus');

  return (
    <ModuleLayout
      title="Permisos Laborales"
      subtitle={`${pendientes} solicitud(es) pendiente(s)`}
      actionIcon="add"
      onAction={() => navigation.navigate('PermisoForm')}
    >
      <SearchBar value={texto} onChangeText={setTexto} placeholder="Buscar por empleado o tipo" />
      <FilterPills options={['Todos', 'Pendiente', 'Aprobado', 'Rechazado']} value={filtro} onChange={setFiltro} />

      <View style={styles.list}>
        {resultados.length === 0 ? (
          <EmptyState icon="document-text-outline" message="No hay solicitudes de permiso con ese criterio." />
        ) : (
          resultados.map(p => (
            <View key={p.id} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={styles.top}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.name, { color: colors.textPrimary }]}>{p.empleadoNombre}</Text>
                  <Text style={[styles.tipo, { color: colors.accent }]}>{p.tipo}</Text>
                </View>
                <StatusBadge status={p.estatus} />
              </View>
              <Text style={[styles.detail, { color: colors.textSecondary }]}>Del {p.desde} al {p.hasta}</Text>
              <Text style={[styles.motivo, { color: colors.textMuted }]}>{p.motivo}</Text>

              {isAdmin && p.estatus === 'Pendiente' && (
                <View style={styles.actions}>
                  <CustomButton
                    title="Aprobar"
                    variant="success"
                    style={styles.actionBtn}
                    textStyle={styles.actionText}
                    onPress={() => aprobar(p.id)}
                  />
                  <CustomButton
                    title="Rechazar"
                    variant="danger"
                    style={styles.actionBtn}
                    textStyle={styles.actionText}
                    onPress={() => rechazar(p.id)}
                  />
                </View>
              )}
            </View>
          ))
        )}
      </View>
    </ModuleLayout>
  );
};

const styles = StyleSheet.create({
  list: { marginTop: SPACING.md, gap: SPACING.sm },
  card: { padding: SPACING.md, borderRadius: 14, borderWidth: 1 },
  top: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.xs },
  name: { fontSize: FONT_SIZE.md, fontWeight: '800' },
  tipo: { fontSize: FONT_SIZE.xs, fontWeight: '700', textTransform: 'uppercase' },
  detail: { fontSize: FONT_SIZE.sm, marginTop: 2 },
  motivo: { fontSize: FONT_SIZE.xs, marginTop: 4, lineHeight: 16 },
  actions: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.md },
  actionBtn: { flex: 1, paddingVertical: SPACING.sm },
  actionText: { fontSize: FONT_SIZE.sm },
});
