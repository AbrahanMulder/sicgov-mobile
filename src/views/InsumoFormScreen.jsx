import React from 'react';
import { Text, StyleSheet, Alert } from 'react-native';
import { useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { FormLayout } from '../components/FormLayout';
import { CustomInput } from '../components/CustomInput';
import { CustomButton } from '../components/CustomButton';
import { ChoiceField } from '../components/ChoiceField';
import { useInsumos } from '../hooks/useInsumos';
import { useTheme } from '../hooks/useTheme';
import { CATEGORIAS_INSUMO, UNIDADES } from '../store/slices/insumosSlice';
import { reglas } from '../config/validation';
import { SPACING, FONT_SIZE } from '../config/theme';

export const InsumoFormScreen = () => {
  const navigation = useNavigation();
  const { colors, isDark } = useTheme();
  const { registrarInsumo, nombreExiste, proveedores } = useInsumos();

  const { control, handleSubmit } = useForm({
    defaultValues: {
      nombre: '',
      categoria: '',
      unidad: '',
      proveedor: '',
      stock: '0',
      stockMinimo: '1',
    },
  });

  const onSubmit = data => {
    registrarInsumo({
      nombre: data.nombre.trim(),
      categoria: data.categoria,
      unidad: data.unidad,
      proveedor: data.proveedor,
      stock: Number(data.stock),
      stockMinimo: Number(data.stockMinimo),
    });
    Alert.alert('Insumo registrado', `${data.nombre.trim()} fue añadido al inventario.`, [
      { text: 'Aceptar', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <FormLayout title="Nuevo Insumo" subtitle="Inventario">
      <Text style={[styles.section, { color: colors.textPrimary }]}>Identificación</Text>
      <CustomInput
        name="nombre"
        control={control}
        rules={{
          ...reglas.objeto('El nombre del insumo', 3, 65),
          validate: v => !nombreExiste(v) || 'Ya existe un insumo con ese nombre',
        }}
        label="Nombre del insumo"
        placeholder="Ej: Aceite de oliva"
        icon={<Ionicons name="cube-outline" size={18} color={colors.textMuted} />}
      />
      <ChoiceField
        name="categoria"
        control={control}
        rules={reglas.requerido('La categoría')}
        label="Categoría"
        options={CATEGORIAS_INSUMO}
      />
      <ChoiceField
        name="unidad"
        control={control}
        rules={reglas.requerido('La unidad de medida')}
        label="Unidad de medida"
        options={UNIDADES}
      />
      <ChoiceField
        name="proveedor"
        control={control}
        rules={reglas.requerido('El proveedor')}
        label="Proveedor"
        options={proveedores}
      />

      <Text style={[styles.section, { color: colors.textPrimary }]}>Existencias</Text>
      <CustomInput
        name="stock"
        control={control}
        rules={reglas.numero('El stock inicial', 0, 9999)}
        label="Stock inicial"
        placeholder="0"
        keyboardType="numeric"
        icon={<Ionicons name="layers-outline" size={18} color={colors.textMuted} />}
      />
      <CustomInput
        name="stockMinimo"
        control={control}
        rules={reglas.numero('El stock mínimo', 1, 9999)}
        label="Stock mínimo (alerta de reposición)"
        placeholder="1"
        keyboardType="numeric"
        icon={<Ionicons name="alert-circle-outline" size={18} color={colors.textMuted} />}
      />

      <CustomButton
        title="Guardar Insumo"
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
