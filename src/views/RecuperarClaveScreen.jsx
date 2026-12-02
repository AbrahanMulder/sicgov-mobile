import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { CustomInput } from '../components/CustomInput';
import { CustomButton } from '../components/CustomButton';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { REGEX, reglas } from '../config/validation';
import { SPACING, FONT_SIZE } from '../config/theme';

const ETAPAS = ['correo', 'codigo', 'clave'];

const Mensaje = ({ texto }) => {
  const { colors, isDark } = useTheme();
  if (!texto) return null;
  return (
    <View style={[styles.errorBox, { backgroundColor: isDark ? 'rgba(248,113,113,0.15)' : colors.dangerLight }]}>
      <Ionicons name="alert-circle" size={16} color={colors.danger} />
      <Text style={[styles.errorText, { color: colors.danger }]}>{texto}</Text>
    </View>
  );
};

// Paso 1: correo electrónico del usuario
const PasoCorreo = ({ onEnviar, error }) => {
  const { colors } = useTheme();
  const { control, handleSubmit } = useForm({ defaultValues: { correo: '' } });

  return (
    <>
      <CustomInput
        name="correo"
        control={control}
        rules={reglas.correo()}
        label="Correo electrónico registrado"
        placeholder="usuario@goodvibes.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        icon={<Ionicons name="mail-outline" size={18} color={colors.textMuted} />}
      />
      <Mensaje texto={error} />
      <CustomButton title="Enviar código" onPress={handleSubmit(d => onEnviar(d.correo))} />
    </>
  );
};

// Paso 2: código de 6 dígitos
const PasoCodigo = ({ correo, codigo, onVerificar, error }) => {
  const { colors, isDark } = useTheme();
  const { control, handleSubmit } = useForm({ defaultValues: { codigo: '' } });

  return (
    <>
      {/* Simulación del correo que enviaría el sistema web */}
      <View style={[styles.mailBox, { backgroundColor: isDark ? colors.surfaceAlt : colors.accentLight, borderColor: colors.accent }]}>
        <Text style={[styles.mailTitle, { color: colors.textPrimary }]}>Correo simulado para {correo}</Text>
        <Text style={[styles.mailText, { color: colors.textSecondary }]}>
          Su código de verificación es: <Text style={{ fontWeight: '800', color: colors.accent }}>{codigo}</Text>
        </Text>
      </View>
      <CustomInput
        name="codigo"
        control={control}
        rules={{
          required: 'El código es obligatorio',
          pattern: { value: REGEX.codigo, message: 'El código debe tener exactamente 6 dígitos' },
        }}
        label="Código de verificación"
        placeholder="000000"
        keyboardType="number-pad"
        maxLength={6}
        icon={<Ionicons name="key-outline" size={18} color={colors.textMuted} />}
      />
      <Mensaje texto={error} />
      <CustomButton title="Verificar código" onPress={handleSubmit(d => onVerificar(d.codigo))} />
    </>
  );
};

// Paso 3: nueva contraseña
const PasoClave = ({ onCambiar }) => {
  const { colors } = useTheme();
  const { control, handleSubmit, getValues } = useForm({ defaultValues: { clave: '', confirmar: '' } });

  return (
    <>
      <CustomInput
        name="clave"
        control={control}
        rules={reglas.clave()}
        label="Nueva contraseña"
        placeholder="Mínimo 8 caracteres, letras y números"
        secureTextEntry
        autoCapitalize="none"
        icon={<Ionicons name="lock-closed-outline" size={18} color={colors.textMuted} />}
      />
      <CustomInput
        name="confirmar"
        control={control}
        rules={{
          required: 'Debe confirmar la contraseña',
          validate: v => v === getValues('clave') || 'Las contraseñas no coinciden',
        }}
        label="Confirmar contraseña"
        placeholder="Repita la contraseña"
        secureTextEntry
        autoCapitalize="none"
        icon={<Ionicons name="lock-closed-outline" size={18} color={colors.textMuted} />}
      />
      <CustomButton title="Cambiar contraseña" onPress={handleSubmit(d => onCambiar(d.clave))} />
    </>
  );
};

export const RecuperarClaveScreen = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { recuperacion, enviarCodigo, verificarCodigo, cambiarClave, reiniciarRecuperacionClave } = useAuth();

  useEffect(() => {
    reiniciarRecuperacionClave();
    return () => reiniciarRecuperacionClave();
  }, []);

  const { etapa, correo, codigo, error } = recuperacion;
  const indice = ETAPAS.indexOf(etapa);
  const titulos = {
    correo: 'Ingrese su correo electrónico para recibir un código de verificación.',
    codigo: 'Ingrese el código de 6 dígitos que le enviamos.',
    clave: 'Cree una nueva contraseña para su cuenta.',
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: Math.max(insets.top, 24) + SPACING.sm }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} color={colors.textPrimary} />
          <Text style={[styles.backText, { color: colors.textPrimary }]}>Volver al inicio de sesión</Text>
        </TouchableOpacity>

        <Text style={[styles.title, { color: colors.textPrimary }]}>Recuperar contraseña</Text>

        {etapa !== 'listo' ? (
          <>
            <View style={styles.steps}>
              {ETAPAS.map((e, i) => (
                <View
                  key={e}
                  style={[styles.step, { backgroundColor: i <= indice ? colors.accent : colors.border }]}
                />
              ))}
            </View>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Paso {indice + 1} de 3. {titulos[etapa]}
            </Text>

            <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              {etapa === 'correo' && <PasoCorreo onEnviar={enviarCodigo} error={error} />}
              {etapa === 'codigo' && (
                <PasoCodigo correo={correo} codigo={codigo} onVerificar={verificarCodigo} error={error} />
              )}
              {etapa === 'clave' && <PasoClave onCambiar={cambiarClave} />}
            </View>
          </>
        ) : (
          <View style={[styles.card, styles.success, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Ionicons name="checkmark-circle" size={64} color={colors.success} />
            <Text style={[styles.successTitle, { color: colors.textPrimary }]}>¡Contraseña actualizada!</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary, textAlign: 'center' }]}>
              Ya puede iniciar sesión con su nueva contraseña.
            </Text>
            <CustomButton
              title="Ir a iniciar sesión"
              style={{ alignSelf: 'stretch', marginTop: SPACING.md }}
              onPress={() => navigation.navigate('Login', { correo })}
            />
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: SPACING.md, paddingBottom: 40 },
  back: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.md },
  backText: { fontSize: FONT_SIZE.sm, fontWeight: '600' },
  title: { fontSize: FONT_SIZE.xxl, fontWeight: '800' },
  steps: { flexDirection: 'row', gap: SPACING.xs, marginTop: SPACING.md },
  step: { flex: 1, height: 5, borderRadius: 3 },
  subtitle: { fontSize: FONT_SIZE.sm, marginVertical: SPACING.md, lineHeight: 19 },
  card: { padding: SPACING.lg, borderRadius: 16, borderWidth: 1 },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    padding: SPACING.sm + 2,
    borderRadius: 10,
    marginBottom: SPACING.md,
  },
  errorText: { flex: 1, fontSize: FONT_SIZE.sm, fontWeight: '600' },
  mailBox: { padding: SPACING.md, borderRadius: 12, borderWidth: 1, marginBottom: SPACING.md },
  mailTitle: { fontSize: FONT_SIZE.xs, fontWeight: '700', marginBottom: 4 },
  mailText: { fontSize: FONT_SIZE.sm },
  success: { alignItems: 'center', gap: SPACING.sm, marginTop: SPACING.lg },
  successTitle: { fontSize: FONT_SIZE.xl, fontWeight: '800' },
});
