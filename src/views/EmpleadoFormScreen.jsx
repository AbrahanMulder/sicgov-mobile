import React from 'react';
import { Text, StyleSheet, Alert } from 'react-native';
import { useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { FormLayout } from '../components/FormLayout';
import { CustomInput } from '../components/CustomInput';
import { CustomButton } from '../components/CustomButton';
import { ChoiceField } from '../components/ChoiceField';
import { useEmpleados } from '../hooks/useEmpleados';
import { useTheme } from '../hooks/useTheme';
import { CARGOS } from '../store/slices/empleadosSlice';
import { reglas, hoyISO } from '../config/validation';
import { SPACING, FONT_SIZE } from '../config/theme';

export const EmpleadoFormScreen = () => {
  const navigation = useNavigation();
  const { colors, isDark } = useTheme();
  const { registrarEmpleado, cedulaExiste, correoExiste } = useEmpleados();

  const { control, handleSubmit } = useForm({
    defaultValues: {
      nombre: '',
      cedula: '',
      correo: '',
      telefono: '',
      cargo: '',
      fechaIngreso: hoyISO(),
    },
  });

  const onSubmit = data => {
    registrarEmpleado({
      nombre: data.nombre.trim(),
      cedula: data.cedula.trim().toUpperCase(),
      correo: data.correo.trim().toLowerCase(),
      telefono: data.telefono.trim(),
      cargo: data.cargo,
      fechaIngreso: data.fechaIngreso,
    });
    Alert.alert('Empleado registrado', `${data.nombre.trim()} fue añadido al personal.`, [
      { text: 'Aceptar', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <FormLayout title="Nuevo Empleado" subtitle="Registro de personal">
      <Text style={[styles.section, { color: colors.textPrimary }]}>Datos personales</Text>
      <CustomInput
        name="nombre"
        control={control}
        rules={reglas.nombre('El nombre y apellido', 3, 60)}
        label="Nombre y apellido"
        placeholder="Ej: María Pérez"
        icon={<Ionicons name="person-outline" size={18} color={colors.textMuted} />}
      />
      <CustomInput
        name="cedula"
        control={control}
        rules={{
          ...reglas.cedula(),
          validate: v => !cedulaExiste(v) || 'Ya existe un empleado con esa cédula',
        }}
        label="Cédula"
        placeholder="V-12345678"
        autoCapitalize="characters"
        icon={<Ionicons name="card-outline" size={18} color={colors.textMuted} />}
      />
      <CustomInput
        name="correo"
        control={control}
        rules={{
          ...reglas.correo(),
          validate: v => !correoExiste(v) || 'Ya existe un empleado con ese correo',
        }}
        label="Correo electrónico"
        placeholder="empleado@goodvibes.com"
        keyboardType="email-address"
        autoCapitalize="none"
        icon={<Ionicons name="mail-outline" size={18} color={colors.textMuted} />}
      />
      <CustomInput
        name="telefono"
        control={control}
        rules={reglas.telefono()}
        label="Teléfono"
        placeholder="0412-1234567"
        keyboardType="phone-pad"
        maxLength={12}
        icon={<Ionicons name="call-outline" size={18} color={colors.textMuted} />}
      />

      <Text style={[styles.section, { color: colors.textPrimary }]}>Datos laborales</Text>
      <ChoiceField
        name="cargo"
        control={control}
        rules={reglas.requerido('El cargo')}
        label="Cargo"
        options={CARGOS}
      />
      <CustomInput
        name="fechaIngreso"
        control={control}
        rules={reglas.fecha('La fecha de ingreso')}
        label="Fecha de ingreso"
        placeholder="AAAA-MM-DD"
        icon={<Ionicons name="calendar-outline" size={18} color={colors.textMuted} />}
      />

      <CustomButton
        title="Guardar Empleado"
        onPress={handleSubmit(onSubmit)}
        icon={<Ionicons name="checkmark-done" size={18} color={isDark ? '#0f172a' : colors.accent} />}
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
