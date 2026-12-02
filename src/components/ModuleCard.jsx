import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';
import { SPACING, FONT_SIZE } from '../config/theme';

// Tarjeta de acceso a un módulo (hub "Más"). Muestra un contador opcional.
export const ModuleCard = ({ title, description, icon, owner, badge, onPress }) => {
  const { colors, isDark } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      <View style={[styles.iconBox, { backgroundColor: isDark ? colors.surfaceAlt : colors.accentLight }]}>
        <Ionicons name={icon} size={24} color={colors.accent} />
      </View>
      <View style={styles.info}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
        <Text style={[styles.desc, { color: colors.textSecondary }]} numberOfLines={2}>{description}</Text>
        {owner ? <Text style={[styles.owner, { color: colors.textMuted }]}>Módulo de {owner}</Text> : null}
      </View>
      {badge !== undefined && badge !== null ? (
        <View style={[styles.badge, { backgroundColor: colors.accent }]}>
          <Text style={[styles.badgeText, { color: isDark ? '#0f172a' : '#ffffff' }]}>{badge}</Text>
        </View>
      ) : null}
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    padding: SPACING.md,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: SPACING.sm,
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: { flex: 1 },
  title: { fontSize: FONT_SIZE.md, fontWeight: '700' },
  desc: { fontSize: FONT_SIZE.xs, marginTop: 2 },
  owner: { fontSize: 10, marginTop: 3, fontWeight: '600' },
  badge: {
    minWidth: 24,
    height: 24,
    borderRadius: 12,
    paddingHorizontal: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: { fontSize: FONT_SIZE.xs, fontWeight: '800' },
});
