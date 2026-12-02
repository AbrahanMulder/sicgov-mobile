import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useForm } from 'react-hook-form';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { CustomInput } from '../components/CustomInput';
import { CustomButton } from '../components/CustomButton';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { reglas } from '../config/validation';
import { CLAVE_DEMO } from '../security/credentials';
import { SPACING, FONT_SIZE } from '../config/theme';

export const LoginScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useTheme();
  const { iniciarSesion, error, limpiarError, usuariosDisponibles } = useAuth();
  const [verClave, setVerClave] = useState(false);

  const { control, handleSubmit, setValue } = useForm({
    defaultValues: { correo: route.params?.correo ?? '', clave: '' },
  });

  // Recibe el correo desde "Recuperar contraseña" (parámetro de navegación).
  useEffect(() => {
    if (route.params?.correo) setValue('correo', route.params.correo);
  }, [route.params?.correo, setValue]);

  useEffect(() => {
    limpiarError();
  }, []);

  const onSubmit = data => iniciarSesion(data);

  const usarDemo = usuario => {
    setValue('correo', usuario.correo, { shouldValidate: true });
    setValue('clave', CLAVE_DEMO, { shouldValidate: true });
    limpiarError();
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: Math.max(insets.top, 24) + SPACING.lg }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.brandBox}>
          <View style={[styles.logo, { backgroundColor: isDark ? colors.surfaceAlt : colors.primary }]}>
            <Ionicons name="wine" size={38} color={colors.accent} />
          </View>
          <Text style={[styles.brand, { color: colors.accent }]}>SICGOV</Text>
          <Text style={[styles.title, { color: colors.textPrimary }]}>Good Vibes Tapas & Bar</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Inicie sesión para gestionar el restaurante
          </Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <CustomInput
            name="correo"
            control={control}
            rules={reglas.correo()}
            label="Correo electrónico"
            placeholder="usuario@goodvibes.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            icon={<Ionicons name="mail-outline" size={18} color={colors.textMuted} />}
          />
          <CustomInput
            name="clave"
            control={control}
            rules={reglas.clave()}
            label="Contraseña"
            placeholder="Mínimo 8 caracteres"
            secureTextEntry={!verClave}
            autoCapitalize="none"
            icon={<Ionicons name="lock-closed-outline" size={18} color={colors.textMuted} />}
          />
          <TouchableOpacity style={styles.toggle} onPress={() => setVerClave(v => !v)}>
            <Ionicons name={verClave ? 'eye-off-outline' : 'eye-outline'} size={16} color={colors.textSecondary} />
            <Text style={[styles.toggleText, { color: colors.textSecondary }]}>
              {verClave ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            </Text>
          </TouchableOpacity>

          {error ? (
            <View style={[styles.errorBox, { backgroundColor: isDark ? 'rgba(248,113,113,0.15)' : colors.dangerLight }]}>
              <Ionicons name="alert-circle" size={16} color={colors.danger} />
              <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
            </View>
          ) : null}

          <CustomButton
            title="Iniciar Sesión"
            onPress={handleSubmit(onSubmit)}
            icon={<Ionicons name="log-in-outline" size={18} color={isDark ? '#0f172a' : colors.accent} />}
          />

          <TouchableOpacity style={styles.forgot} onPress={() => navigation.navigate('RecuperarClave')}>
            <Text style={[styles.forgotText, { color: colors.accent }]}>¿Olvidó su contraseña?</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.demoCard, { backgroundColor: colors.surfaceAlt, borderLeftColor: colors.accent }]}>
          <Text style={[styles.demoTitle, { color: colors.textPrimary }]}>Credenciales de demostración</Text>
          <Text style={[styles.demoText, { color: colors.textSecondary }]}>
            Datos ficticios. Contraseña de todos los usuarios: {CLAVE_DEMO}. Toque un usuario para autocompletar.
          </Text>
          <View style={styles.demoList}>
            {usuariosDisponibles.map(u => (
              <TouchableOpacity
                key={u.id}
                onPress={() => usarDemo(u)}
                style={[styles.demoChip, { backgroundColor: colors.surface, borderColor: colors.border }]}
              >
                <Text style={[styles.demoChipName, { color: colors.textPrimary }]}>{u.nombre.split(' ')[0]}</Text>
                <Text style={[styles.demoChipRole, { color: colors.accent }]}>{u.rol}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: SPACING.md, paddingBottom: 40 },
  brandBox: { alignItems: 'center', marginBottom: SPACING.lg },
  logo: {
    width: 76,
    height: 76,
    borderRadius: 38,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  brand: { fontSize: FONT_SIZE.sm, fontWeight: '800', letterSpacing: 2 },
  title: { fontSize: FONT_SIZE.xl, fontWeight: '800', marginTop: 2 },
  subtitle: { fontSize: FONT_SIZE.sm, marginTop: 4, textAlign: 'center' },
  card: {
    padding: SPACING.lg,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: SPACING.md,
  },
  toggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: -SPACING.xs,
    marginBottom: SPACING.md,
  },
  toggleText: { fontSize: FONT_SIZE.xs, fontWeight: '600' },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    padding: SPACING.sm + 2,
    borderRadius: 10,
    marginBottom: SPACING.md,
  },
  errorText: { flex: 1, fontSize: FONT_SIZE.sm, fontWeight: '600' },
  forgot: { alignItems: 'center', marginTop: SPACING.md },
  forgotText: { fontSize: FONT_SIZE.sm, fontWeight: '700' },
  demoCard: {
    padding: SPACING.md,
    borderRadius: 12,
    borderLeftWidth: 4,
  },
  demoTitle: { fontSize: FONT_SIZE.sm, fontWeight: '700' },
  demoText: { fontSize: FONT_SIZE.xs, marginTop: 4, lineHeight: 16 },
  demoList: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginTop: SPACING.sm },
  demoChip: {
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  demoChipName: { fontSize: FONT_SIZE.sm, fontWeight: '700' },
  demoChipRole: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase' },
});
