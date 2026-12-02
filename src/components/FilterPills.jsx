import React from 'react';
import { ScrollView, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { SPACING, FONT_SIZE } from '../config/theme';

// Pastillas de selección única. Se usa como filtro de listas y como selector de formularios.
export const FilterPills = ({ options, value, onChange }) => {
  const { colors, isDark } = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.row}
    >
      {options.map(opt => {
        const selected = opt === value;
        return (
          <TouchableOpacity
            key={opt}
            activeOpacity={0.8}
            onPress={() => onChange(opt)}
            style={[
              styles.pill,
              { backgroundColor: colors.surface, borderColor: colors.border },
              selected && {
                backgroundColor: isDark ? colors.accent : colors.primary,
                borderColor: colors.accent,
              },
            ]}
          >
            <Text
              style={[
                styles.text,
                { color: colors.textSecondary },
                selected && { color: isDark ? '#0f172a' : colors.textLight, fontWeight: '700' },
              ]}
            >
              {opt}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  row: {
    gap: SPACING.sm,
    paddingBottom: SPACING.xs,
  },
  pill: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  text: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
  },
});
