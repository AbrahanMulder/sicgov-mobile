import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';
import { SPACING, FONT_SIZE } from '../config/theme';

export const EmptyState = ({ icon = 'file-tray-outline', message }) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.box, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Ionicons name={icon} size={40} color={colors.textMuted} />
      <Text style={[styles.text, { color: colors.textSecondary }]}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    padding: SPACING.xl,
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: 'dashed',
    gap: SPACING.sm,
  },
  text: {
    fontSize: FONT_SIZE.sm,
    textAlign: 'center',
  },
});
