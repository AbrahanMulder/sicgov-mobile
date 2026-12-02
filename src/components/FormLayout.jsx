import React from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { ScreenHeader } from './ScreenHeader';
import { useTheme } from '../hooks/useTheme';
import { SPACING } from '../config/theme';

// Contenedor común de las pantallas de formulario: cabecera + teclado + scroll.
export const FormLayout = ({ title, subtitle, children }) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title={title} subtitle={subtitle} icon="close" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  content: {
    padding: SPACING.md,
    paddingBottom: 48,
  },
});
