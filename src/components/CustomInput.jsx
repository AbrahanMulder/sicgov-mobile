import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Controller } from 'react-hook-form';
import { useTheme } from '../hooks/useTheme';
import { SPACING, FONT_SIZE } from '../config/theme';

export function CustomInput({
  name,
  control,
  rules,
  label,
  placeholder,
  secureTextEntry,
  icon,
  style,
  ...rest
}) {
  const { colors, isDark } = useTheme();

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({
        field: { onChange, onBlur, value },
        fieldState: { error }
      }) => (
        <View style={styles.container}>
          {label && (
            <Text style={[styles.label, { color: colors.textPrimary }]}>{label}</Text>
          )}
          <View style={[
            styles.inputWrapper,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
            error && {
              borderColor: colors.danger,
              backgroundColor: isDark ? 'rgba(239, 68, 68, 0.1)' : '#fff5f5',
            }
          ]}>
            {icon && <View style={styles.iconContainer}>{icon}</View>}
            <TextInput
              style={[styles.input, { color: colors.textPrimary }, style]}
              placeholder={placeholder}
              placeholderTextColor={colors.textMuted}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value ? String(value) : ''}
              secureTextEntry={secureTextEntry}
              {...rest}
            />
          </View>
          {error && (
            <Text style={[styles.errorText, { color: colors.danger }]}>
              {error.message || 'Campo no válido'}
            </Text>
          )}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    marginBottom: SPACING.xs,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 10,
    paddingHorizontal: SPACING.md,
  },
  iconContainer: {
    marginRight: SPACING.sm,
  },
  input: {
    flex: 1,
    height: 48,
    fontSize: FONT_SIZE.md,
  },
  errorText: {
    fontSize: FONT_SIZE.xs,
    marginTop: 4,
    fontWeight: '500',
  },
});
