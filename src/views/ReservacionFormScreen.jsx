import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CustomInput } from '../components/CustomInput';
import { CustomButton } from '../components/CustomButton';
import { useAppDispatch, useAppSelector } from '../store';
import { crearReservacion } from '../store/slices/reservacionesSlice';
import { useTheme } from '../hooks/useTheme';
import { SPACING, FONT_SIZE } from '../config/theme';
import { Ionicons } from '@expo/vector-icons';
import { reglas, hoyISO } from '../config/validation';

export const ReservacionFormScreen = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const { colors, isDark } = useTheme();
  const areas = useAppSelector(state => state.mesas.areas);
  const [areaSeleccionadaId, setAreaSeleccionadaId] = useState(areas[0]?.id || 'ARE-01');

  const { control, handleSubmit } = useForm({
    defaultValues: {
      clienteNombre: '',
      clienteCedula: '',
      telefono: '',
      personas: '2',
      fecha: hoyISO(),
      hora: '20:00',
      notas: ''
    }
  });

  const onSubmit = data => {
    const area = areas.find(a => a.id === areaSeleccionadaId);
    dispatch(crearReservacion({
      clienteNombre: data.clienteNombre.trim(),
      clienteCedula: data.clienteCedula.trim(),
      telefono: data.telefono.trim(),
      personas: parseInt(data.personas, 10),
      areaId: areaSeleccionadaId,
      areaNombre: area ? area.nombre : 'Salón Principal',
      fecha: data.fecha,
      hora: data.hora,
      notas: data.notas?.trim(),
      estatus: 'Confirmada'
    }));

    Alert.alert(
      '¡Reservación Agendada!',
      `Se ha registrado la reserva para ${data.clienteNombre} (${data.personas} comensales) en ${area?.nombre}.`,
      [{ text: 'Aceptar', onPress: () => navigation.goBack() }]
    );
  };

  const safeHeaderPaddingTop = Math.max(insets.top, 24) + SPACING.sm;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.headerBg, paddingTop: safeHeaderPaddingTop }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="close" size={24} color={colors.textLight} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.headerText }]}>Agendar Reservación</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Selector de Área */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>1. Selección de Salón / Área</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.areasScroll}>
          {areas.map(a => {
            const isSelected = a.id === areaSeleccionadaId;
            return (
              <TouchableOpacity
                key={a.id}
                style={[
                  styles.areaPill,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                  isSelected && {
                    backgroundColor: isDark ? colors.accent : colors.primary,
                    borderColor: colors.accent,
                  }
                ]}
                onPress={() => setAreaSeleccionadaId(a.id)}
              >
                <Text
                  style={[
                    styles.areaPillText,
                    { color: colors.textSecondary },
                    isSelected && { color: isDark ? '#0f172a' : colors.textLight, fontWeight: '700' }
                  ]}
                >
                  {a.nombre}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Datos de la Reserva */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary, marginTop: SPACING.md }]}>
          2. Datos de Contacto
        </Text>
        <CustomInput
          name="clienteNombre"
          control={control}
          rules={reglas.nombre('El nombre del cliente', 3, 60)}
          label="Nombre del Cliente Titular"
          placeholder="Ej: Sofía Ramírez"
          icon={<Ionicons name="person-outline" size={18} color={colors.textMuted} />}
        />

        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <CustomInput
              name="clienteCedula"
              control={control}
              rules={reglas.cedula()}
              label="Cédula"
              placeholder="V-28000111"
              autoCapitalize="characters"
            />
          </View>
          <View style={{ flex: 1 }}>
            <CustomInput
              name="telefono"
              control={control}
              rules={reglas.telefono()}
              label="Teléfono"
              placeholder="0412-1234567"
              keyboardType="phone-pad"
              maxLength={12}
            />
          </View>
        </View>

        {/* Fecha, Hora y Cantidad */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary, marginTop: SPACING.sm }]}>
          3. Detalles de Asistencia
        </Text>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <CustomInput
              name="personas"
              control={control}
              rules={reglas.numero('Los comensales', 1, 20)}
              label="N° Comensales"
              placeholder="2"
              keyboardType="numeric"
              icon={<Ionicons name="people-outline" size={18} color={colors.textMuted} />}
            />
          </View>
          <View style={{ flex: 1 }}>
            <CustomInput
              name="hora"
              control={control}
              rules={reglas.hora()}
              label="Hora"
              placeholder="20:00"
              icon={<Ionicons name="time-outline" size={18} color={colors.textMuted} />}
            />
          </View>
        </View>

        <CustomInput
          name="fecha"
          control={control}
          rules={{
            ...reglas.fecha('La fecha'),
            validate: v => {
              const base = reglas.fecha('La fecha').validate(v);
              if (base !== true) return base;
              return v >= hoyISO() || 'La fecha no puede ser anterior a hoy';
            },
          }}
          label="Fecha de la Reserva"
          placeholder="AAAA-MM-DD"
          icon={<Ionicons name="calendar-outline" size={18} color={colors.textMuted} />}
        />

        <CustomInput
          name="notas"
          control={control}
          label="Notas Especiales / Ocasión (Opcional)"
          placeholder="Ej: Cumpleaños, mesa cerca de la ventana"
          multiline
          numberOfLines={2}
          icon={<Ionicons name="chatbubble-outline" size={18} color={colors.textMuted} />}
        />

        <CustomButton
          title="Guardar y Confirmar Reservación"
          onPress={handleSubmit(onSubmit)}
          variant="primary"
          style={styles.submitBtn}
          icon={<Ionicons name="checkmark-done" size={18} color={isDark ? '#0f172a' : colors.accent} />}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: SPACING.md,
    paddingHorizontal: SPACING.md,
  },
  backBtn: {
    padding: SPACING.xs,
  },
  headerTitle: {
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  content: {
    padding: SPACING.md,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: SPACING.sm,
  },
  areasScroll: {
    gap: SPACING.sm,
    paddingBottom: SPACING.xs,
  },
  areaPill: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
  },
  areaPillText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  submitBtn: {
    marginTop: SPACING.sm,
  },
});
