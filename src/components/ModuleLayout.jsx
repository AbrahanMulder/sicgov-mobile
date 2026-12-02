import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { ScreenHeader } from './ScreenHeader';
import { useTheme } from '../hooks/useTheme';
import { SPACING } from '../config/theme';

// Contenedor común de las pantallas de listado de cada módulo.
export const ModuleLayout = ({ title, subtitle, actionIcon, onAction, children }) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title={title} subtitle={subtitle} actionIcon={actionIcon} onAction={onAction} />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: SPACING.md, paddingBottom: 48 },
});
