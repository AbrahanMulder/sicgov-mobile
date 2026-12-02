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
import { usePromociones } from '../hooks/usePromociones';
import { useSearch } from '../hooks/useSearch';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { SPACING, FONT_SIZE } from '../config/theme';

const CAMPOS = ['titulo', 'codigo', 'descripcion'];

export const PromocionesScreen = () => {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isAdmin } = useAuth();
  const { promociones, activas, alternar } = usePromociones();
  const { texto, setTexto, filtro, setFiltro, resultados } = useSearch(promociones, CAMPOS, 'estatus');

  return (
    <ModuleLayout
      title="Promociones"
      subtitle="Ofertas para los clientes"
      actionIcon="add"
      onAction={() => navigation.navigate('PromocionForm')}
    >
      <View style={styles.row}>
        <StatCard
          title="Activas"
          value={activas}
          subtitle="Vigentes hoy"
          accentColor={colors.success}
          icon={<Ionicons name="pricetag" size={18} color={colors.success} />}
        />
        <StatCard
          title="Total"
          value={promociones.length}
          subtitle="Registradas"
          accentColor={colors.info}
          icon={<Ionicons name="megaphone" size={18} color={colors.info} />}
        />
      </View>

      <SearchBar value={texto} onChangeText={setTexto} placeholder="Buscar por título o código" />
      <FilterPills options={['Todos', 'Activa', 'Inactiva', 'Vencida']} value={filtro} onChange={setFiltro} />

      <View style={styles.list}>
        {resultados.length === 0 ? (
          <EmptyState icon="pricetags-outline" message="No se encontraron promociones con ese criterio." />
        ) : (
          resultados.map(p => (
            <View key={p.id} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={styles.top}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.name, { color: colors.textPrimary }]}>{p.titulo}</Text>
                  <Text style={[styles.code, { color: colors.accent }]}>Código: {p.codigo} • {p.descuento}% OFF</Text>
                </View>
                <StatusBadge status={p.estatus} />
              </View>
              <Text style={[styles.desc, { color: colors.textSecondary }]}>{p.descripcion}</Text>
              <Text style={[styles.desc, { color: colors.textMuted }]}>Vigente hasta: {p.vigenteHasta}</Text>

              {isAdmin && p.estatus !== 'Vencida' && (
                <CustomButton
                  title={p.activa ? 'Desactivar' : 'Activar'}
                  variant={p.activa ? 'outline' : 'success'}
                  style={styles.toggleBtn}
                  textStyle={styles.toggleText}
                  onPress={() => alternar(p.id)}
                />
              )}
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
  top: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.xs },
  name: { fontSize: FONT_SIZE.md, fontWeight: '800' },
  code: { fontSize: FONT_SIZE.xs, fontWeight: '700', marginTop: 2 },
  desc: { fontSize: FONT_SIZE.xs, marginTop: 4, lineHeight: 16 },
  toggleBtn: { marginTop: SPACING.md, paddingVertical: SPACING.sm },
  toggleText: { fontSize: FONT_SIZE.sm },
});
