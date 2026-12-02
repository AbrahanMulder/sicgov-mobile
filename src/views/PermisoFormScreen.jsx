import React from 'react';
import { Text, StyleSheet, Alert } from 'react-native';
import { useForm } from 'react-hook-form';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { FormLayout } from '../components/FormLayout';
import { CustomInput } from '../components/CustomInput';
import { CustomButton } from '../components/CustomButton';
import { ChoiceField } from '../components/ChoiceField';
import { usePermisos } from '../hooks/usePermisos';
import { useEmpleados } from '../hooks/useEmpleados';
import { useTheme } from '../hooks/useTheme';
import { TIPOS_PERMISO } from '../store/slices/permisosSlice';
import { reglas, hoyISO } from '../config/validation';
import { SPACING, FONT_SIZE } from '../config/theme';

export const PermisoFormScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { colors, isDark } = useTheme();
  const { solicitar } = usePermisos();
  const { empleados } = useEmpleados();

  const activos = empleados.filter(e => e.estatus === 'Activo');
  // Parámetro de navegación opcional: empleado preseleccionado desde el módulo Personal.
  const preseleccionado = empleados.find(e => e.id === route.params?.empleadoId);

  const { control, handleSubmit, getValues } = useForm({
    defaultValues: {
      empleado: preseleccionado?.nombre ?? '',
      tipo: '',
      desde: hoyISO(),
      hasta: hoyISO(),
      motivo: '',
    },
  });

  const onSubmit = data => {
    const emp = empleados.find(e => e.nombre === data.empleado);
    solicitar({
      empleadoId: emp?.id,
      empleadoNombre: data.empleado,
      tipo: data.tipo,
      desde: data.desde,
      hasta: data.hasta,
      motivo: data.motivo.trim(),
    });
    Alert.alert('Solicitud enviada', 'El permiso quedó en estado Pendiente de aprobación.', [
      { text: 'Aceptar', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <FormLayout title="Solicitar Permiso" subtitle="Permisos laborales">
      <Text style={[styles.section, { color: colors.textPrimary }]}>Solicitante</Text>
      <ChoiceField
        name="empleado"
        control={control}
        rules={reglas.requerido('El empleado')}
        label="Empleado"
        options={activos.map(e => e.nombre)}
      />
      <ChoiceField
        name="tipo"
        control={control}
        rules={reglas.requerido('El tipo de permiso')}
        label="Tipo de permiso"
        options={TIPOS_PERMISO}
      />

      <Text style={[styles.section, { color: colors.textPrimary }]}>Período</Text>
      <CustomInput
        name="desde"
        control={control}
        rules={reglas.fecha('La fecha de inicio')}
        label="Desde"
        placeholder="AAAA-MM-DD"
        icon={<Ionicons name="calendar-outline" size={18} color={colors.textMuted} />}
      />
      <CustomInput
        name="hasta"
        control={control}
        rules={{
          ...reglas.fecha('La fecha de fin'),
          validate: v => {
            const base = reglas.fecha('La fecha de fin').validate(v);
            if (base !== true) return base;
            return v >= getValues('desde') || 'La fecha de fin no puede ser anterior al inicio';
          },
        }}
        label="Hasta"
        placeholder="AAAA-MM-DD"
        icon={<Ionicons name="calendar" size={18} color={colors.textMuted} />}
      />
      <CustomInput
        name="motivo"
        control={control}
        rules={reglas.texto('El motivo', 10, 200)}
        label="Motivo"
        placeholder="Describa el motivo de la solicitud"
        multiline
        numberOfLines={3}
        maxLength={200}
        icon={<Ionicons name="chatbubble-outline" size={18} color={colors.textMuted} />}
      />

      <CustomButton
        title="Enviar Solicitud"
        onPress={handleSubmit(onSubmit)}
        icon={<Ionicons name="send" size={16} color={isDark ? '#0f172a' : colors.accent} />}
      />
    </FormLayout>
  );
};

const styles = StyleSheet.create({
  section: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: SPACING.sm,
  },
});
