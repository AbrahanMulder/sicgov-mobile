import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { useForm } from 'react-hook-form';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CustomInput } from '../components/CustomInput';
import { CustomButton } from '../components/CustomButton';
import { useOrders } from '../hooks/useOrders';
import { useTables } from '../hooks/useTables';
import { useTheme } from '../hooks/useTheme';
import { useAppSelector } from '../store';
import { SPACING, FONT_SIZE } from '../config/theme';
import { Ionicons } from '@expo/vector-icons';
import { reglas } from '../config/validation';

export const PedidoFormScreen = () => {
  const insets = useSafeAreaInsets();
  const route = useRoute();
  const navigation = useNavigation();
  const { colors, isDark } = useTheme();
  const { registrarComanda, calcularTotales } = useOrders();
  const { todasLasMesas } = useTables();
  const productos = useAppSelector(state => state.menu.productos);

  // Mesa seleccionada
  const mesasLibres = todasLasMesas.filter(m => m.estatus === 'Disponible');
  const [mesaSeleccionadaId, setMesaSeleccionadaId] = useState(
    route.params?.mesaId || (mesasLibres.length > 0 ? mesasLibres[0].id : '')
  );

  // Carrito de productos seleccionados
  const [cantidades, setCantidades] = useState({});
  const { control, handleSubmit } = useForm({
    defaultValues: {
      clienteNombre: '',
      clienteCedula: '',
      notas: ''
    }
  });

  const cambiarCantidad = (productoId, delta) => {
    setCantidades(prev => {
      const actual = prev[productoId] || 0;
      const nuevo = Math.max(0, actual + delta);
      if (nuevo === 0) {
        const copy = { ...prev };
        delete copy[productoId];
        return copy;
      }
      return { ...prev, [productoId]: nuevo };
    });
  };

  const itemsSeleccionados = Object.keys(cantidades).map(prodId => {
    const prod = productos.find(p => p.id === prodId);
    return {
      productoId: prod.id,
      nombre: prod.nombre,
      precioUnitario: prod.precio,
      cantidad: cantidades[prodId]
    };
  });

  const { subtotal, iva, total } = calcularTotales(itemsSeleccionados);

  const onSubmit = data => {
    if (!mesaSeleccionadaId) {
      Alert.alert('Error', 'Debe seleccionar una mesa disponible.');
      return;
    }
    if (itemsSeleccionados.length === 0) {
      Alert.alert('Comanda Vacía', 'Debe seleccionar al menos un platillo o bebida del menú.');
      return;
    }
    try {
      registrarComanda({
        mesaId: mesaSeleccionadaId,
        clienteNombre: data.clienteNombre.trim(),
        clienteCedula: data.clienteCedula.trim(),
        items: itemsSeleccionados,
        origen: 'POS_Mesonero'
      });
      Alert.alert('¡Comanda Registrada!', `El pedido ha sido enviado a Cocina exitosamente. Total: $${total.toFixed(2)}`, [{
        text: 'Aceptar',
        onPress: () => navigation.goBack()
      }]);
    } catch (err) {
      Alert.alert('Error', err.message || 'No se pudo crear la comanda.');
    }
  };

  const safeHeaderPaddingTop = Math.max(insets.top, 24) + SPACING.sm;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header Modal */}
      <View style={[styles.header, { backgroundColor: colors.headerBg, paddingTop: safeHeaderPaddingTop }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="close" size={24} color={colors.textLight} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.headerText }]}>Apertura de Comanda POS</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Selector de Mesa */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>1. Selección de Mesa</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.mesasScroll}>
          {mesasLibres.length === 0 ? (
            <Text style={[styles.noMesasText, { color: colors.danger }]}>
              No hay mesas disponibles en este momento.
            </Text>
          ) : (
            mesasLibres.map(m => {
              const isSelected = m.id === mesaSeleccionadaId;
              return (
                <TouchableOpacity
                  key={m.id}
                  style={[
                    styles.mesaPill,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                    isSelected && {
                      backgroundColor: isDark ? colors.accent : colors.primary,
                      borderColor: colors.accent,
                    }
                  ]}
                  onPress={() => setMesaSeleccionadaId(m.id)}
                >
                  <Text
                    style={[
                      styles.mesaPillNumber,
                      { color: colors.textPrimary },
                      isSelected && { color: isDark ? '#0f172a' : colors.textLight }
                    ]}
                  >
                    Mesa #{m.numero}
                  </Text>
                  <Text
                    style={[
                      styles.mesaPillArea,
                      { color: colors.textMuted },
                      isSelected && { color: isDark ? '#1e293b' : 'rgba(255,255,255,0.8)' }
                    ]}
                  >
                    {m.areaNombre}
                  </Text>
                </TouchableOpacity>
              );
            })
          )}
        </ScrollView>

        {/* Datos del Cliente con React Hook Form */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary, marginTop: SPACING.md }]}>
          2. Datos del Cliente
        </Text>
        <CustomInput
          name="clienteNombre"
          control={control}
          rules={reglas.texto('El nombre del cliente', 3, 60)}
          label="Nombre o Referencia de Mesa"
          placeholder="Ej: Familia González / Barra 3"
          icon={<Ionicons name="person-outline" size={18} color={colors.textMuted} />}
        />
        <CustomInput
          name="clienteCedula"
          control={control}
          label="Cédula / Documento (Opcional)"
          placeholder="V-12345678"
          autoCapitalize="characters"
          rules={reglas.cedula(false)}
          icon={<Ionicons name="card-outline" size={18} color={colors.textMuted} />}
        />

        {/* Selector de Platillos */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary, marginTop: SPACING.sm }]}>
          3. Agregar Platillos y Bebidas
        </Text>
        <View style={[styles.menuList, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {productos.map(prod => {
            const qty = cantidades[prod.id] || 0;
            return (
              <View key={prod.id} style={[styles.menuItem, { borderBottomColor: colors.border }]}>
                <View style={styles.menuItemInfo}>
                  <Text style={[styles.menuItemName, { color: colors.textPrimary }]}>{prod.nombre}</Text>
                  <Text style={[styles.menuItemCat, { color: colors.textSecondary }]}>
                    ${prod.precio.toFixed(2)} • {prod.categoria}
                  </Text>
                </View>

                {/* Stepper +/- */}
                <View style={[styles.stepper, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
                  <TouchableOpacity
                    style={styles.stepBtn}
                    onPress={() => cambiarCantidad(prod.id, -1)}
                    disabled={qty === 0}
                  >
                    <Ionicons
                      name="remove"
                      size={16}
                      color={qty === 0 ? colors.textMuted : colors.textPrimary}
                    />
                  </TouchableOpacity>

                  <Text style={[styles.stepText, { color: colors.textPrimary }]}>{qty}</Text>

                  <TouchableOpacity
                    style={styles.stepBtn}
                    onPress={() => cambiarCantidad(prod.id, 1)}
                  >
                    <Ionicons name="add" size={16} color={colors.accent} />
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </View>

        {/* Resumen de Cuenta */}
        <View style={[styles.resumenCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.resumenTitle, { color: colors.textSecondary }]}>Resumen Estimado</Text>
          <View style={styles.resumenRow}>
            <Text style={[styles.resumenLabel, { color: colors.textSecondary }]}>Subtotal ({itemsSeleccionados.length} items):</Text>
            <Text style={[styles.resumenValue, { color: colors.textPrimary }]}>${subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.resumenRow}>
            <Text style={[styles.resumenLabel, { color: colors.textSecondary }]}>IVA (16%):</Text>
            <Text style={[styles.resumenValue, { color: colors.textPrimary }]}>${iva.toFixed(2)}</Text>
          </View>
          <View style={[styles.resumenDivider, { backgroundColor: colors.border }]} />
          <View style={styles.resumenRow}>
            <Text style={[styles.resumenTotalLabel, { color: colors.textPrimary }]}>Total:</Text>
            <Text style={[styles.resumenTotalValue, { color: colors.success }]}>${total.toFixed(2)}</Text>
          </View>
        </View>

        {/* Botón de Envío */}
        <CustomButton
          title={`Confirmar y Enviar a Cocina ($${total.toFixed(2)})`}
          onPress={handleSubmit(onSubmit)}
          variant="primary"
          style={styles.submitBtn}
          icon={<Ionicons name="send" size={18} color={isDark ? '#0f172a' : colors.accent} />}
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
  mesasScroll: {
    gap: SPACING.sm,
    paddingBottom: SPACING.xs,
  },
  noMesasText: {
    fontSize: FONT_SIZE.xs,
    fontStyle: 'italic',
  },
  mesaPill: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
  },
  mesaPillNumber: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
  },
  mesaPillArea: {
    fontSize: 10,
  },
  menuList: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: SPACING.lg,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
    borderBottomWidth: 1,
  },
  menuItemInfo: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  menuItemName: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  menuItemCat: {
    fontSize: FONT_SIZE.xs,
    marginTop: 2,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
  },
  stepBtn: {
    padding: 8,
  },
  stepText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
    minWidth: 24,
    textAlign: 'center',
  },
  resumenCard: {
    borderRadius: 12,
    padding: SPACING.md,
    borderWidth: 1,
    marginBottom: SPACING.lg,
  },
  resumenTitle: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
  },
  resumenRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  resumenLabel: {
    fontSize: FONT_SIZE.sm,
  },
  resumenValue: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
  },
  resumenDivider: {
    height: 1,
    marginVertical: SPACING.sm,
  },
  resumenTotalLabel: {
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  resumenTotalValue: {
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  submitBtn: {
    marginTop: SPACING.xs,
  },
});
