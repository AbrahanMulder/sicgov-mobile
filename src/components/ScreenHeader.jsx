import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';
import { SPACING, FONT_SIZE } from '../config/theme';

// Cabecera para pantallas apiladas (Stack): botón atrás/cerrar, título y acción opcional.
export const ScreenHeader = ({ title, subtitle, icon = 'chevron-back', actionIcon, onAction }) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.header,
        { backgroundColor: colors.headerBg, paddingTop: Math.max(insets.top, 24) + SPACING.sm },
      ]}
    >
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.btn}
        accessibilityLabel="Volver"
      >
        <Ionicons name={icon} size={24} color={colors.textLight} />
      </TouchableOpacity>

      <View style={styles.titleBox}>
        <Text style={[styles.title, { color: colors.headerText }]} numberOfLines={1}>{title}</Text>
        {subtitle ? (
          <Text style={[styles.subtitle, { color: colors.textMuted }]} numberOfLines={1}>{subtitle}</Text>
        ) : null}
      </View>

      {actionIcon ? (
        <TouchableOpacity onPress={onAction} style={[styles.btn, styles.action, { backgroundColor: colors.accent }]}>
          <Ionicons name={actionIcon} size={20} color={colors.isDark ? '#0f172a' : '#ffffff'} />
        </TouchableOpacity>
      ) : (
        <View style={styles.btn} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },
  btn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  action: {
    borderRadius: 18,
  },
  titleBox: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: FONT_SIZE.xs,
    marginTop: 2,
  },
});
