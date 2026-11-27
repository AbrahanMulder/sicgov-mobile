import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { HeaderBar } from '../components/HeaderBar';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { SPACING, FONT_SIZE } from '../config/theme';
import { Ionicons } from '@expo/vector-icons';

export const PerfilScreen = () => {
  const { user, usuariosDisponibles, seleccionarUsuario } = useAuth();
  const { colors, isDark, toggleTheme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <HeaderBar title="Perfil y Ajustes" subtitle="Gestión de roles y configuración del sistema" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Switch Modo Claro / Modo Oscuro */}
        <View style={[styles.settingCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.settingLeft}>
            <View style={[styles.settingIconBox, { backgroundColor: `${colors.accent}18` }]}>
              <Ionicons name={isDark ? "moon" : "sunny"} size={22} color={colors.accent} />
            </View>
            <View style={styles.settingTextBox}>
              <Text style={[styles.settingTitle, { color: colors.textPrimary }]}>Modo Oscuro</Text>
              <Text style={[styles.settingSubtitle, { color: colors.textSecondary }]}>
                {isDark ? 'Tema oscuro activo para menor fatiga visual' : 'Tema claro activo'}
              </Text>
            </View>
          </View>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: '#cbd5e1', true: colors.accent }}
            thumbColor={isDark ? '#0f172a' : '#ffffff'}
          />
        </View>

        {/* Tarjeta de Usuario Activo */}
        <View style={[styles.userCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.avatarCircle, { backgroundColor: isDark ? colors.surfaceAlt : colors.primary }]}>
            <Text style={[styles.avatarInitials, { color: colors.accent }]}>
              {user ? user.nombre.split(' ').map(n => n[0]).join('').substring(0, 2) : 'GV'}
            </Text>
          </View>

          <Text style={[styles.userName, { color: colors.textPrimary }]}>{user?.nombre}</Text>
          <Text style={[styles.userRoleTag, { color: colors.accent, backgroundColor: isDark ? colors.surfaceAlt : colors.secondary }]}>
            {user?.rol}
          </Text>

          <View style={[styles.infoDivider, { backgroundColor: colors.border }]} />

          <View style={styles.infoRow}>
            <Ionicons name="card-outline" size={16} color={colors.textSecondary} />
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Cédula:</Text>
            <Text style={[styles.infoValue, { color: colors.textPrimary }]}>{user?.cedula}</Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="mail-outline" size={16} color={colors.textSecondary} />
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Correo:</Text>
            <Text style={[styles.infoValue, { color: colors.textPrimary }]}>{user?.correo}</Text>
          </View>

          {user?.telefono && (
            <View style={styles.infoRow}>
              <Ionicons name="call-outline" size={16} color={colors.textSecondary} />
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Teléfono:</Text>
              <Text style={[styles.infoValue, { color: colors.textPrimary }]}>{user.telefono}</Text>
            </View>
          )}
        </View>

        {/* Simulación de Usuarios / Integrantes del Proyecto */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Simular Usuario (Integrantes del Proyecto)
        </Text>
        <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
          Cambia de usuario para probar la aplicación con distintos roles del equipo:
        </Text>

        <View style={[styles.usersList, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {usuariosDisponibles.map(u => {
            const isSelected = user?.id === u.id;
            return (
              <TouchableOpacity
                key={u.id}
                style={[
                  styles.memberItem,
                  { borderBottomColor: colors.border },
                  isSelected && { backgroundColor: isDark ? 'rgba(251, 191, 36, 0.12)' : '#fffbeb' }
                ]}
                onPress={() => seleccionarUsuario(u.id)}
              >
                <View style={styles.memberLeft}>
                  <View
                    style={[
                      styles.memberDot,
                      { backgroundColor: isSelected ? colors.accent : colors.border }
                    ]}
                  />
                  <View>
                    <Text
                      style={[
                        styles.memberName,
                        { color: colors.textPrimary },
                        isSelected && { fontWeight: '800', color: isDark ? colors.accent : colors.primary }
                      ]}
                    >
                      {u.nombre}
                    </Text>
                    <Text style={[styles.memberDetails, { color: colors.textMuted }]}>
                      C.I: {u.cedula} • {u.correo}
                    </Text>
                  </View>
                </View>
                <View
                  style={[
                    styles.roleBadge,
                    { backgroundColor: isDark ? colors.surfaceAlt : colors.surfaceAlt },
                    isSelected && { backgroundColor: isDark ? colors.accent : colors.primary }
                  ]}
                >
                  <Text
                    style={[
                      styles.roleBadgeText,
                      { color: colors.textSecondary },
                      isSelected && { color: isDark ? '#0f172a' : colors.textLight }
                    ]}
                  >
                    {u.rol}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Info del Proyecto Sociotecnológico */}
        <View style={[styles.projectInfoCard, { backgroundColor: colors.surfaceAlt, borderLeftColor: colors.accent }]}>
          <Text style={[styles.projectTitle, { color: isDark ? colors.accent : colors.primary }]}>
            Proyecto Sociotecnológico SICGOV
          </Text>
          <Text style={[styles.projectDesc, { color: colors.textSecondary }]}>
            Sistema de Información Web y Móvil para la Gestión de Restaurante con Procesamiento de Lenguaje Natural (PLN) para la Comunidad Good Vibes Tapas & Bar.
          </Text>
          <Text style={[styles.projectSemestre, { color: colors.textMuted }]}>
            Electiva III — Unidad 3: Adapters (React Native + Redux + RHF)
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: SPACING.md,
    paddingBottom: 40,
  },
  settingCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: SPACING.md,
    elevation: 2,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm + 4,
    flex: 1,
  },
  settingIconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingTextBox: {
    flex: 1,
  },
  settingTitle: {
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  settingSubtitle: {
    fontSize: FONT_SIZE.xs,
    marginTop: 2,
  },
  userCard: {
    padding: SPACING.lg,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    marginBottom: SPACING.lg,
    elevation: 3,
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  avatarInitials: {
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
  },
  userName: {
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  userRoleTag: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    paddingVertical: 2,
    paddingHorizontal: 10,
    borderRadius: 10,
    marginTop: 4,
    textTransform: 'uppercase',
  },
  infoDivider: {
    height: 1,
    width: '100%',
    marginVertical: SPACING.md,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  infoLabel: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    width: 65,
  },
  infoValue: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '500',
    flex: 1,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionSubtitle: {
    fontSize: FONT_SIZE.xs,
    marginBottom: SPACING.md,
    marginTop: 2,
  },
  usersList: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: SPACING.lg,
  },
  memberItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
    borderBottomWidth: 1,
  },
  memberLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    flex: 1,
  },
  memberDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  memberName: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
  },
  memberDetails: {
    fontSize: 10,
    marginTop: 2,
  },
  roleBadge: {
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  roleBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  projectInfoCard: {
    padding: SPACING.md,
    borderRadius: 12,
    borderLeftWidth: 4,
  },
  projectTitle: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginBottom: 4,
  },
  projectDesc: {
    fontSize: FONT_SIZE.xs,
    lineHeight: 16,
  },
  projectSemestre: {
    fontSize: 10,
    marginTop: 6,
    fontWeight: '600',
  },
});
