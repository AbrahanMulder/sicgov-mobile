import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppSelector } from '../store';
import { useTheme } from '../hooks/useTheme';
import { SPACING, FONT_SIZE } from '../config/theme';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export const HeaderBar = ({
  title = 'Good Vibes Tapas & Bar',
  subtitle = 'SICGOV Mobile Suite'
}) => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { user } = useAppSelector(state => state.auth);
  const { isDark, colors, toggleTheme } = useTheme();

  const safePaddingTop = Math.max(insets.top, 24) + SPACING.sm;

  return (
    <View style={[
      styles.header,
      {
        backgroundColor: colors.headerBg,
        paddingTop: safePaddingTop,
        borderBottomColor: colors.border,
      }
    ]}>
      <View style={styles.titleArea}>
        <Text style={[styles.brand, { color: colors.accent }]}>SICGOV</Text>
        <Text style={[styles.title, { color: colors.headerText }]} numberOfLines={1}>{title}</Text>
        {subtitle && (
          <Text style={[styles.subtitle, { color: isDark ? colors.textMuted : 'rgba(255,255,255,0.7)' }]} numberOfLines={1}>
            {subtitle}
          </Text>
        )}
      </View>

      <View style={styles.rightSection}>
        {/* Switch Modo Claro / Modo Oscuro */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={toggleTheme}
          style={[
            styles.themeBtn,
            {
              backgroundColor: isDark ? 'rgba(251, 191, 36, 0.15)' : 'rgba(255, 255, 255, 0.15)',
              borderColor: isDark ? 'rgba(251, 191, 36, 0.3)' : 'rgba(255, 255, 255, 0.25)',
            }
          ]}
          accessibilityLabel={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
        >
          <Ionicons
            name={isDark ? "sunny" : "moon"}
            size={18}
            color={isDark ? "#fbbf24" : "#fef08a"}
          />
        </TouchableOpacity>

        {user && (
          <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('Perfil')} style={[
            styles.userBadge,
            {
              backgroundColor: isDark ? colors.surfaceAlt : 'rgba(255, 255, 255, 0.12)',
              borderColor: isDark ? colors.border : 'rgba(255, 255, 255, 0.2)',
            }
          ]}>
            <Text style={[styles.userName, { color: colors.textLight }]}>{user.nombre.split(' ')[0]}</Text>
            <Text style={[styles.userRole, { color: colors.accent }]}>{user.rol}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingBottom: SPACING.md + 4,
    paddingHorizontal: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
    borderBottomWidth: 1,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  titleArea: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  brand: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 2,
  },
  title: {
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: FONT_SIZE.xs,
    marginTop: 2,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  themeBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  userBadge: {
    paddingVertical: SPACING.xs + 2,
    paddingHorizontal: SPACING.sm + 4,
    borderRadius: 10,
    alignItems: 'flex-end',
    borderWidth: 1,
  },
  userName: {
    fontWeight: '700',
    fontSize: FONT_SIZE.sm,
  },
  userRole: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});
