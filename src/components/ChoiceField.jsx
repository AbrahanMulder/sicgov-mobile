import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Controller } from 'react-hook-form';
import { FilterPills } from './FilterPills';
import { useTheme } from '../hooks/useTheme';
import { SPACING, FONT_SIZE } from '../config/theme';

// Campo de selección integrado con React Hook Form (Controller + control).
export const ChoiceField = ({ name, control, rules, label, options }) => {
  const { colors } = useTheme();

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { value, onChange }, fieldState: { error } }) => (
        <View style={styles.container}>
          {label ? <Text style={[styles.label, { color: colors.textPrimary }]}>{label}</Text> : null}
          <FilterPills options={options} value={value} onChange={onChange} />
          {error ? (
            <Text style={[styles.error, { color: colors.danger }]}>
              {error.message || 'Seleccione una opción'}
            </Text>
          ) : null}
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: SPACING.md },
  label: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    marginBottom: SPACING.xs,
  },
  error: {
    fontSize: FONT_SIZE.xs,
    marginTop: 4,
    fontWeight: '500',
  },
});
