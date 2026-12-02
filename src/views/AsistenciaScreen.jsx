import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { ModuleLayout } from '../components/ModuleLayout';
import { StatCard } from '../components/StatCard';
import { FilterPills } from '../components/FilterPills';
import { StatusBadge } from '../components/StatusBadge';
import { EmptyState } from '../components/EmptyState';
import { CustomButton } from '../components/CustomButton';
import { useAsistencia } from '../hooks/useAsistencia';
import { useSearch } from '../hooks/useSearch';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { SPACING, FONT_SIZE } from '../config/theme';

const CAMPOS = ['empleadoNombre', 'fecha'];

export const AsistenciaScreen = () => {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isAdmin, user } = useAuth();
  const { registros, miEmpleado, miRegistroHoy, presentes, ausentes, marcarEntrada, marcarSalida } = useAsistencia();
  const { filtro, setFiltro, resultados } = useSearch(registros, CAMPOS, 'estatus');

  const onEntrada = () => {
    if (marcarEntrada()) Alert.alert('Entrada registrada', 'Su asistencia de hoy fue guardada.');
  };
  const onSalida = () => {
    if (marcarSalida()) Alert.alert('Salida registrada', 'Que tenga un buen descanso.');
  };

  return (
    <ModuleLayout
      title="Asistencia"
      subtitle="Control de entradas y salidas"
      actionIcon={isAdmin ? 'create' : undefined}
      onAction={() => navigation.navigate('AsistenciaForm')}
    >
      <View style={styles.row}>
        <StatCard
          title="Presentes"
          value={presentes}
          subtitle="Con registro de entrada"
          accentColor={colors.success}
          icon={<Ionicons name="checkmark-circle" size={18} color={colors.success} />}
        />
        <StatCard
          title="Ausentes"
          value={ausentes}
          subtitle="Sin registro"
          accentColor={colors.danger}
          icon={<Ionicons name="close-circle" size={18} color={colors.danger} />}
        />
      </View>

      <View style={[styles.myCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.myTitle, { color: colors.textPrimary }]}>Mi asistencia de hoy</Text>
        {miEmpleado ? (
          <>
            <Text style={[styles.detail, { color: colors.textSecondary }]}>
              {user.nombre} •{' '}
              {miRegistroHoy
                ? `Entrada ${miRegistroHoy.horaEntrada}${miRegistroHoy.horaSalida ? ` / Salida ${miRegistroHoy.horaSalida}` : ''}`
                : 'Aún no ha marcado entrada'}
            </Text>
            <View style={styles.actions}>
              <CustomButton
                title="Marcar entrada"
                variant="success"
                disabled={!!miRegistroHoy}
                style={styles.actionBtn}
                textStyle={styles.actionText}
                onPress={onEntrada}
              />
              <CustomButton
                title="Marcar salida"
                variant="secondary"
                disabled={!miRegistroHoy || !!miRegistroHoy.horaSalida}
                style={styles.actionBtn}
                textStyle={styles.actionText}
                onPress={onSalida}
              />
            </View>
          </>
        ) : (
          <Text style={[styles.detail, { color: colors.textSecondary }]}>
            Su usuario no está asociado a un empleado del personal.
          </Text>
        )}
      </View>

      <Text style={[styles.section, { color: colors.textPrimary }]}>Registros</Text>
      <FilterPills options={['Todos', 'Presente', 'Tarde', 'Ausente']} value={filtro} onChange={setFiltro} />

      <View style={styles.list}>
        {resultados.length === 0 ? (
          <EmptyState icon="time-outline" message="No hay registros de asistencia con ese filtro." />
        ) : (
          resultados.map(r => (
            <View key={r.id} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={styles.top}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.name, { color: colors.textPrimary }]}>{r.empleadoNombre}</Text>
                  <Text style={[styles.detail, { color: colors.textSecondary }]}>{r.fecha}</Text>
                </View>
                <StatusBadge status={r.estatus} />
              </View>
              <Text style={[styles.detail, { color: colors.textMuted }]}>
                Entrada: {r.horaEntrada || '--:--'} • Salida: {r.horaSalida || '--:--'}
              </Text>
            </View>
          ))
        )}
      </View>
    </ModuleLayout>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.md },
  myCard: { padding: SPACING.md, borderRadius: 14, borderWidth: 1, marginBottom: SPACING.md },
  myTitle: { fontSize: FONT_SIZE.md, fontWeight: '800', marginBottom: 4 },
  actions: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.md },
  actionBtn: { flex: 1, paddingVertical: SPACING.sm },
  actionText: { fontSize: FONT_SIZE.sm },
  section: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: SPACING.sm,
  },
  list: { marginTop: SPACING.md, gap: SPACING.sm },
  card: { padding: SPACING.md, borderRadius: 14, borderWidth: 1 },
  top: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  name: { fontSize: FONT_SIZE.md, fontWeight: '800' },
  detail: { fontSize: FONT_SIZE.xs, marginTop: 2 },
});
