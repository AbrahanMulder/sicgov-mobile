import { createSlice } from '@reduxjs/toolkit';
const initialState = {
  productos: [{
    id: 'PRD-01',
    nombre: 'Tapa de Jamón Serrano y Tomate',
    categoria: 'Tapas',
    precio: 4.5,
    descripcion: 'Pan rústico tostado, tomate rallado y jamón ibérico',
    disponible: true,
    tiempoEstimadoMin: 8
  }, {
    id: 'PRD-02',
    nombre: 'Croquetas de Pollo y Jamón',
    categoria: 'Tapas',
    precio: 5.0,
    descripcion: 'Croquetas cremosas artesanales (4 unidades)',
    disponible: true,
    tiempoEstimadoMin: 10
  }, {
    id: 'PRD-03',
    nombre: 'Papas Bravas Good Vibes',
    categoria: 'Tapas',
    precio: 4.0,
    descripcion: 'Papas crujientes bañadas en salsa brava picante y alioli',
    disponible: true,
    tiempoEstimadoMin: 12
  }, {
    id: 'PRD-04',
    nombre: 'Burger Gourmet Tapas & Bar',
    categoria: 'Platos Fuertes',
    precio: 8.5,
    descripcion: 'Carne angus 180g, queso manchego, cebolla caramelizada y papas',
    disponible: true,
    tiempoEstimadoMin: 18
  }, {
    id: 'PRD-05',
    nombre: 'Pizza Margarita Artesanal',
    categoria: 'Platos Fuertes',
    precio: 7.5,
    descripcion: 'Masa madre, salsa pomodoro italiana, mozzarella y albahaca fresca',
    disponible: true,
    tiempoEstimadoMin: 15
  }, {
    id: 'PRD-06',
    nombre: 'Tacos de Cerdo Glaseado (3 uds)',
    categoria: 'Platos Fuertes',
    precio: 6.5,
    descripcion: 'Cerdo mechado en salsa BBQ de la casa y pico de gallo',
    disponible: true,
    tiempoEstimadoMin: 14
  }, {
    id: 'PRD-07',
    nombre: 'Mojito Clásico con Menta',
    categoria: 'Bebidas',
    precio: 4.0,
    descripcion: 'Ron añejo, hierbabuena fresca, jugo de limón y soda',
    disponible: true,
    tiempoEstimadoMin: 5
  }, {
    id: 'PRD-08',
    nombre: 'Sangría Española de la Casa',
    categoria: 'Bebidas',
    precio: 4.5,
    descripcion: 'Vino tinto joven, frutas maceradas y toque cítrico',
    disponible: true,
    tiempoEstimadoMin: 5
  }, {
    id: 'PRD-09',
    nombre: 'Cerveza Artesanal IPA 330ml',
    categoria: 'Bebidas',
    precio: 3.5,
    descripcion: 'Cerveza lupulada local bien fría',
    disponible: true,
    tiempoEstimadoMin: 3
  }, {
    id: 'PRD-10',
    nombre: 'Churros con Chocolate Caliente',
    categoria: 'Postres',
    precio: 4.0,
    descripcion: 'Churros crujientes con azúcar, canela y salsa de chocolate belga',
    disponible: true,
    tiempoEstimadoMin: 10
  }],
  categoriaSeleccionada: 'Todas'
};
export const menuSlice = createSlice({
  name: 'menu',
  initialState,
  reducers: {
    setCategoria: (state, action) => {
      state.categoriaSeleccionada = action.payload;
    },
    toggleDisponibilidad: (state, action) => {
      const prod = state.productos.find(p => p.id === action.payload);
      if (prod) {
        prod.disponible = !prod.disponible;
      }
    }
  }
});
export const {
  setCategoria,
  toggleDisponibilidad
} = menuSlice.actions;
export default menuSlice.reducer;