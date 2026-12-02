import React from 'react';
import { Text, StyleSheet, Alert } from 'react-native';
import { useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { FormLayout } from '../components/FormLayout';
import { CustomInput } from '../components/CustomInput';
import { CustomButton } from '../components/CustomButton';
import { ChoiceField } from '../components/ChoiceField';
import { useAsistencia } from '../hooks/useAsistencia';
import { useTheme } from '../hooks/useTheme';
import { REGEX, reglas, hoyISO } from '../config/validation';
import { SPACING, FONT_SIZE } from '../config/theme';

// Registro manual de asistencia (corrección por parte del administrador).
export const AsistenciaFormScreen = () => {
  const navigation = useNavigation();
  const { colors, isDark } = useTheme();
  const { empleados, registrarManual } = useAsistencia();

  const { control, handleSubmit, getValues, watch } = useForm({
    defaultValues: {
      empleado: '',
      fecha: hoyISO(),
      estatus: '',
      horaEntrada: '',
      horaSalida: '',
    },
  });

  const estatus = watch('estatus');
  const ausente = estatus === 'Ausente';

  const onSubmit = data => {
    const emp = empleados.find(e => e.nombre === data.empleado);
    registrarManual({
      empleadoId: emp?.id,
      empleadoNombre: data.empleado,
      fecha: data.fecha,
      estatus: data.estatus,
      horaEntrada: ausente ? '' : data.horaEntrada,
      horaSalida: ausente ? '' : data.horaSalida ?? '',
    });
    Alert.alert('Asistencia registrada', `Se guardó el registro de ${data.empleado}.`, [
      { text: 'Aceptar', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <FormLayout title="Registrar Asistencia" subtitle="Registro manual">
      <ChoiceField
        name="empleado"
        control={control}
        rules={reglas.requerido('El empleado')}
        label="Empleado"
        options={empleados.filter(e => e.estatus === 'Activo').map(e => e.nombre)}
      />
      <CustomInput
        name="fecha"
        control={control}
        rules={reglas.fecha('La fecha')}
        label="Fecha"
        placeholder="AAAA-MM-DD"
        icon={<Ionicons name="calendar-outline" size={18} color={colors.textMuted} />}
      />
      <ChoiceField
        name="estatus"
        control={control}
        rules={reglas.requerido('El estatus')}
        label="Estatus"
        options={['Presente', 'Tarde', 'Ausente']}
      />

      {!ausente && (
        <>
          <Text style={[styles.section, { color: colors.textPrimary }]}>Horario</Text>
          <CustomInput
            name="horaEntrada"
            control={control}
            rules={reglas.hora('La hora de entrada')}
            label="Hora de entrada"
            placeholder="08:00"
            maxLength={5}
            icon={<Ionicons name="log-in-outline" size={18} color={colors.textMuted} />}
          />
          <CustomInput
            name="horaSalida"
            control={control}
            rules={{
              validate: v => {
                if (!v) return true;
                if (!REGEX.hora.test(v)) return 'La hora de salida debe tener formato HH:MM (24 h)';
                return v > getValues('horaEntrada') || 'La salida debe ser posterior a la entrada';
              },
            }}
            label="Hora de salida (opcional)"
            placeholder="16:00"
            maxLength={5}
            icon={<Ionicons name="log-out-outline" size={18} color={colors.textMuted} />}
          />
        </>
      )}

      <CustomButton
        title="Guardar Registro"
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
