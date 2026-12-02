import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { HeaderBar } from '../components/HeaderBar';
import { ModuleCard } from '../components/ModuleCard';
import { useAuth } from '../hooks/useAuth';
import { useEmpleados } from '../hooks/useEmpleados';
import { usePermisos } from '../hooks/usePermisos';
import { useInsumos } from '../hooks/useInsumos';
import { useAsistencia } from '../hooks/useAsistencia';
import { usePromociones } from '../hooks/usePromociones';
import { useTheme } from '../hooks/useTheme';
import { SPACING, FONT_SIZE } from '../config/theme';

export const ModulosScreen = () => {
  const navigation = useNavigation();
  const { colors, isDark } = useTheme();
  const { user } = useAuth();
  const { activos } = useEmpleados();
  const { pendientes } = usePermisos();
  const { bajoStock } = useInsumos();
  const { presentes } = useAsistencia();
  const { activas } = usePromociones();

  const iniciales = user ? user.nombre.split(' ').map(n => n[0]).join('').substring(0, 2) : 'GV';

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <HeaderBar title="Más Módulos" subtitle="Administración del restaurante" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Perfil')}
          style={[styles.userCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
          <View style={[styles.avatar, { backgroundColor: isDark ? colors.surfaceAlt : colors.primary }]}>
            <Text style={[styles.avatarText, { color: colors.accent }]}>{iniciales}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.userName, { color: colors.textPrimary }]}>{user?.nombre}</Text>
            <Text style={[styles.userRole, { color: colors.accent }]}>{user?.rol} • Ver perfil</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
        </TouchableOpacity>

        <Text style={[styles.section, { color: colors.textPrimary }]}>Módulos del Sistema</Text>

        <ModuleCard
          title="Personal"
          description="Registro y estatus de los empleados"
          icon="people"
          owner="Jorge Cabrera"
          badge={activos}
          onPress={() => navigation.navigate('Empleados')}
        />
        <ModuleCard
          title="Permisos Laborales"
          description="Solicitudes de permiso y aprobaciones"
          icon="document-text"
          owner="Mariangel Bokor"
          badge={pendientes}
          onPress={() => navigation.navigate('Permisos')}
        />
        <ModuleCard
          title="Inventario"
          description="Insumos, existencias y alertas de reposición"
          icon="cube"
          owner="Leizer Torrealba"
          badge={bajoStock}
          onPress={() => navigation.navigate('Insumos')}
        />
        <ModuleCard
          title="Asistencia"
          description="Marcaje de entrada y salida del personal"
          icon="time"
          owner="Abrahan Rodriguez"
          badge={presentes}
          onPress={() => navigation.navigate('Asistencia')}
        />
        <ModuleCard
          title="Promociones"
          description="Ofertas y códigos promocionales"
          icon="pricetags"
          owner="Santiago Coello"
          badge={activas}
          onPress={() => navigation.navigate('Promociones')}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: SPACING.md, paddingBottom: 40 },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    padding: SPACING.md,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: SPACING.lg,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { fontSize: FONT_SIZE.lg, fontWeight: '800' },
  userName: { fontSize: FONT_SIZE.md, fontWeight: '800' },
  userRole: { fontSize: FONT_SIZE.xs, fontWeight: '700', marginTop: 2 },
  section: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: SPACING.sm,
  },
});
