import React from 'react';
import { Alert } from 'react-native';
import { useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { FormLayout } from '../components/FormLayout';
import { CustomInput } from '../components/CustomInput';
import { CustomButton } from '../components/CustomButton';
import { usePromociones } from '../hooks/usePromociones';
import { useTheme } from '../hooks/useTheme';
import { REGEX, reglas, hoyISO } from '../config/validation';

export const PromocionFormScreen = () => {
  const navigation = useNavigation();
  const { colors, isDark } = useTheme();
  const { registrarPromocion, codigoExiste } = usePromociones();

  const { control, handleSubmit } = useForm({
    defaultValues: { titulo: '', codigo: '', descripcion: '', descuento: '10', vigenteHasta: '' },
  });

  const onSubmit = data => {
    registrarPromocion({
      titulo: data.titulo.trim(),
      codigo: data.codigo.trim().toUpperCase(),
      descripcion: data.descripcion.trim(),
      descuento: Number(data.descuento),
      vigenteHasta: data.vigenteHasta,
    });
    Alert.alert('Promoción creada', `"${data.titulo.trim()}" ya está disponible.`, [
      { text: 'Aceptar', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <FormLayout title="Nueva Promoción" subtitle="Ofertas para clientes">
      <CustomInput
        name="titulo"
        control={control}
        rules={reglas.objeto('El título', 3, 65)}
        label="Título de la promoción"
        placeholder="Ej: Martes de Tapas"
        icon={<Ionicons name="megaphone-outline" size={18} color={colors.textMuted} />}
      />
      <CustomInput
        name="codigo"
        control={control}
        rules={{
          required: 'El código es obligatorio',
          pattern: {
            value: REGEX.codigoPromo,
            message: 'Use de 4 a 12 letras mayúsculas o números, sin espacios',
          },
          validate: v => !codigoExiste(v) || 'Ya existe una promoción con ese código',
        }}
        label="Código promocional"
        placeholder="TAPAS10"
        autoCapitalize="characters"
        maxLength={12}
        icon={<Ionicons name="pricetag-outline" size={18} color={colors.textMuted} />}
      />
      <CustomInput
        name="descripcion"
        control={control}
        rules={reglas.texto('La descripción', 10, 200)}
        label="Descripción"
        placeholder="Condiciones y beneficios de la promoción"
        multiline
        numberOfLines={3}
        maxLength={200}
        icon={<Ionicons name="document-text-outline" size={18} color={colors.textMuted} />}
      />
      <CustomInput
        name="descuento"
        control={control}
        rules={reglas.numero('El descuento (%)', 1, 100)}
        label="Descuento (%)"
        placeholder="10"
        keyboardType="numeric"
        maxLength={3}
        icon={<Ionicons name="pie-chart-outline" size={18} color={colors.textMuted} />}
      />
      <CustomInput
        name="vigenteHasta"
        control={control}
        rules={{
          ...reglas.fecha('La fecha de vigencia'),
          validate: v => {
            const base = reglas.fecha('La fecha de vigencia').validate(v);
            if (base !== true) return base;
            return v >= hoyISO() || 'La vigencia no puede ser una fecha pasada';
          },
        }}
        label="Vigente hasta"
        placeholder="AAAA-MM-DD"
        icon={<Ionicons name="calendar-outline" size={18} color={colors.textMuted} />}
      />

      <CustomButton
        title="Crear Promoción"
        onPress={handleSubmit(onSubmit)}
        icon={<Ionicons name="checkmark-done" size={18} color={isDark ? '#0f172a' : colors.accent} />}
      />
    </FormLayout>
  );
};
