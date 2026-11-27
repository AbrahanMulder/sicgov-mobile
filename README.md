# SICGOV Mobile — Good Vibes Tapas & Bar 🍷🍽️

**Universidad Politécnica Territorial de Lara Andrés Eloy Blanco (UPTAEB)**  
**PNF en Informática — Trayecto IV**  
**Unidad Curricular:** Electiva III (Desarrollo Móvil)  
**Docente:** Prof. José Escalona  
**Correo de Entrega:** `uptaebjoseescalona@gmail.com`  
**Evaluación:** Unidad 3: Adapters / Proyecto Sociotecnológico (20 pts / 20%)  

---

## 👥 Equipo de Proyecto (Autores)

| Integrante | Cédula | Rol en el Proyecto |
| :--- | :--- | :--- |
| **Jorge Cabrera** | V-28.123.456 | Administrador / Gestión de Salón |
| **Mariangel Bokor** | V-29.456.789 | Administrador / Reservaciones |
| **Leizer Torrealba** | V-27.987.654 | Administrador / Menú Gastronómico |
| **Abrahan Rodriguez** | V-28.654.321 | Mesonero / Facturación y Comandas |
| **Santiago Coello** | V-29.876.543 | Mesonero / Atención al Cliente |

---

## 📱 Descripción General del Proyecto

**SICGOV Mobile** es la adaptación móvil oficial del proyecto sociotecnológico desarrollado para el restaurante y bar de tapas **Good Vibes Tapas & Bar**. La aplicación permite la gestión integral y en tiempo real de:
1. **Salón y Distribución de Mesas:** Monitoreo visual de las áreas físicas (*Terraza Principal, Barra & Lounge, Salón VIP, Jardín Exterior*) y estados dinámicos (*Disponible, Ocupada, Reservada*).
2. **Catálogo Gastronómico (Menú):** Clasificación por categorías (*Tapas, Platos Fuertes, Bebidas, Postres*), precios en divisa y disponibilidad en cocina.
3. **Punto de Venta Móvil (Comandas / Pedidos):** Registro rápido de órdenes por mesa, cálculo automático de Subtotal + 16% IVA + Total, y ciclo de vida de comandas (*Pendiente ➔ Preparando ➔ Listo ➔ Entregado ➔ Pagado*).
4. **Agenda de Reservaciones:** Control de comensales, áreas solicitadas, fechas y horarios de atención.
5. **Multi-Usuario / Roles:** Selector dinámico de integrantes del equipo en la pestaña *Equipo*, permitiendo evaluar la aplicación desde la perspectiva de cualquiera de los 5 desarrolladores con sus respectivos roles y permisos.

---

## 🎯 Cumplimiento de la Rúbrica de Evaluación (20 Puntos)

La aplicación fue desarrollada cumpliendo estrictamente con el 100% de los lineamientos solicitados en la guía de evaluación:

### 1. Componentes Funcionales y Reutilizables (2 pts)
*Ubicación:* `src/components/`  
Se desarrollaron 5 componentes modulares y altamente desacoplados:
- **`CustomButton`:** Botón configurable con variantes (`primary`, `secondary`, `accent`, `danger`, `success`, `outline`), iconos vectoriales y soporte para estado de carga (`ActivityIndicator`).
- **`CustomInput`:** Componente de entrada de texto fuertemente integrado con `react-hook-form` mediante `<Controller />`, gestión de labels, iconos laterales, estados de foco y mensajes de error reactivos.
- **`StatusBadge`:** Chip indicador de estatus con colores y fondos contextuales para mesas (*Disponible, Ocupada, Reservada*) y comandas (*Pendiente, Preparando, Listo, Entregado, Pagado*).
- **`StatCard`:** Tarjeta de métricas KPI para el Dashboard con acento visual, contenedor de icono, conteo numérico y etiqueta descriptiva.
- **`HeaderBar`:** Barra de navegación superior con branding de Good Vibes Tapas & Bar y chip del usuario en sesión activa.

### 2. Implementación de React Navigation (3 pts)
*Ubicación:* `src/routes/`
- **Bottom Tabs (`BottomTabNavigator.tsx`):** Navegación persistente de 5 pestañas con iconos interactivos de Ionicons:
  - 🏠 **Inicio (`InicioTab`):** Resumen KPI, acceso rápido y lista de comandas en tiempo real.
  - 🪑 **Salón (`MesasTab`):** Plano físico y asignación de mesas filtradas por área.
  - 🍔 **Menú (`MenuTab`):** Catálogo gastronómico organizado por categorías.
  - 📅 **Reservas (`ReservacionesTab`):** Lista cronológica de reservaciones y confirmación.
  - 👤 **Equipo (`PerfilTab`):** Perfil del usuario activo y simulador de cambio de integrantes.
- **Native Stack (`AppNavigator.tsx`):** Pila de navegación para vistas modales y flujos transaccionales:
  - `CrearPedido` (`PedidoFormScreen.tsx`): Apertura de comandas desde mesa.
  - `DetallePedido` (`DetallePedidoScreen.tsx`): Factura detallada y avance de flujo de cocina.
  - `CrearReservacion` (`ReservacionFormScreen.tsx`): Formulario de reserva de mesa.

### 3. Manejo de Formularios con React Hook Form y Validaciones (3 pts)
*Ubicación:* `src/views/PedidoFormScreen.tsx` y `src/views/ReservacionFormScreen.tsx`
- Implementación de `useForm` con validaciones declarativas, gestión de estados `errors`, `isValid`, y renderizado controlado a través del componente `<CustomInput />` con `Controller`.
- **Validaciones implementadas:**
  - *Nombre del Cliente:* Requerido, longitud mínima de 3 caracteres y máxima de 60.
  - *Cédula de Identidad:* Opcional o requerida, regex numérico venezolano (6 a 9 dígitos).
  - *Teléfono de Contacto:* Validación con regex estricto de operadoras venezolanas (`0414`, `0424`, `0412`, `0416`, `0426`, `0251`).
  - *Cantidad de Personas:* Rango validado entre 1 y 20 personas.
  - *Fecha y Hora:* Formatos ISO requeridos (`YYYY-MM-DD` y `HH:MM`).
  - *Selección obligatoria de al menos un plato/bebida* en la creación de comanda.

### 4. Redux Toolkit como Estado Global en Memoria (4 pts)
*Ubicación:* `src/store/`
La aplicación utiliza Redux Toolkit como base de datos en memoria para gestionar el estado reactivo sin necesidad de servidores externos:
- **`store/index.ts`:** Configuración centralizada del store, `RootState`, `AppDispatch` y hooks tipados `useAppDispatch` y `useAppSelector`.
- **`authSlice.ts`:** Gestión del usuario autenticado, roles (*Administrador, Mesonero, Cocinero*) y simulación de cambio entre los 5 compañeros de equipo.
- **`mesasSlice.ts`:** Distribución de áreas físicas y mesas; asignación de mesa a comanda y liberación al pagar.
- **`menuSlice.ts`:** Catálogo de productos con categoría, precio y toggle de disponibilidad de stock.
- **`pedidosSlice.ts`:** Base de comandas, cálculo de IVA (16%), subtotal y total, y ciclo de vida de los pedidos.
- **`reservacionesSlice.ts`:** Control de reservaciones agendadas y cambio de estatus.

### 5. Creación y Uso de Custom Hooks (2 pts)
*Ubicación:* `src/hooks/`
Se diseñaron 3 Custom Hooks especializados para encapsular la lógica de negocio y evitar repetición de código:
- **`useOrders.ts`:** Centraliza el cálculo de subtotales e impuestos, creación de comanda, avance de estatus en cocina (`avanzarEstadoComanda`) y cobranza con liberación automática de mesa (`cobrarYLiberarMesa`).
- **`useTables.ts`:** Encapsula el filtrado de mesas por área física, cálculo en tiempo real de disponibilidad (*Mesas Libres, Ocupadas, Reservadas*) y cambios de estado.
- **`useAuth.ts`:** Manejo de la identidad activa, roles y permisos de acceso para la interfaz.

### 6. Estilos con StyleSheet y Arquitectura Limpia (2 pts)
*Ubicación:* `src/config/theme.ts`
- Toda la UI fue construida utilizando `StyleSheet.create` de React Native, asegurando alto rendimiento nativo.
- Sistema de diseño centralizado con paleta de colores corporativa (Slate 900 `#0f172a`, Gold/Amber `#f59e0b`, Emerald `#10b981`), espaciados normalizados (`SPACING`), tipografía escalable (`FONT_SIZE`) y radios de borde (`BORDER_RADIUS`).
- Arquitectura modular desacoplada:
  ```text
  SICGOV_Mobile/
  ├── src/
  │   ├── components/      # Componentes reutilizables (CustomButton, CustomInput, etc.)
  │   ├── config/          # Constantes de tema, colores y espaciados
  │   ├── hooks/           # Custom Hooks de lógica de negocio (useOrders, useTables)
  │   ├── routes/          # Navegadores Stack y Tab con tipado TypeScript
  │   ├── store/           # Redux Toolkit (Store central + 5 Slices)
  │   │   └── slices/
  │   └── views/           # Pantallas de la aplicación
  ├── App.tsx              # Componente raíz con Providers
  ├── app.json             # Configuración del ecosistema Expo
  ├── package.json         # Dependencias del proyecto
  ├── tsconfig.json        # Configuración de TypeScript
  └── README.md            # Documentación técnica de entrega
  ```

### 7. Demostración y Funcionamiento General (4 pts)
- Flujo interactivo 100% funcional y libre de fallos de compilación (`tsc --noEmit` verificado con 0 errores).

---

## 🚀 Guía de Instalación y Ejecución

### Prerrequisitos
- Node.js (versión 18 o superior recomendada).
- Dispositivo móvil con la app **Expo Go** instalada (disponible gratis en Google Play Store y App Store) o emulador Android/iOS.

### Pasos para Ejecutar

1. **Abrir la terminal en la carpeta del proyecto:**
   ```bash
   cd c:\xampp\htdocs\SICGOV_Mobile
   ```

2. **Instalar dependencias (si es primera vez):**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo Expo:**
   ```bash
   npx expo start
   ```

4. **Visualizar la Aplicación:**
   - **En Dispositivo Físico:** Abra la cámara de su teléfono (iOS) o la app **Expo Go** (Android) y escanee el código QR que aparece en la terminal.
   - **En Emulador Android:** Presione la tecla `a` en la terminal.
   - **En Navegador Web:** Presione la tecla `w` en la terminal.

---

## 🧪 Guía para la Demostración del Docente

Para comprobar fácilmente cada uno de los requisitos evaluados durante la revisión:

1. **Verificar el Dashboard de Inicio:**
   - Observe las 4 tarjetas métricas (Ventas Hoy, Mesas Ocupadas, Mesas Libres, Pedidos Activos).
   - Presione el botón **+ Nueva Comanda** o seleccione una comanda activa para ver su detalle.

2. **Probar el Plano de Mesas y Filtro por Áreas:**
   - Vaya a la pestaña **Salón**.
   - Presione las pastillas superiores (*Terraza Principal, Barra & Lounge, Salón VIP, Jardín Exterior*). Las mesas se filtran de forma reactiva.
   - Toque una mesa disponible para abrir inmediatamente una comanda asignada a esa mesa.

3. **Probar Formulario con Validaciones (React Hook Form):**
   - Vaya al formulario de nueva comanda o nueva reservación.
   - Intente enviar el formulario vacío: observará los mensajes de validación en rojo debajo de cada campo.
   - Ingrese una cédula o teléfono inválido para comprobar las reglas de validación en tiempo real.

4. **Flujo Completo de una Comanda en Cocina:**
   - Abra el detalle de una comanda (ejemplo: `#PED-101`).
   - Observe el desglose de platos, subtotal, 16% IVA y total.
   - Presione **Enviar a Cocina (Preparando)** ➔ el estatus cambia instantáneamente.
   - Presione **Marcar como Listo para Servir** ➔ el estado avanza.
   - Presione **Marcar como Entregado**.
   - Presione **Cobrar Factura y Liberar Mesa** ➔ se confirma el pago, la comanda finaliza, y la mesa asociada pasa automáticamente a estado **Disponible** en el plano del restaurante.

5. **Simular Diferentes Integrantes del Equipo:**
   - Vaya a la pestaña **Equipo**.
   - En la sección *Cambiar Usuario Activo*, seleccione a cualquiera de los integrantes (*Abrahan, Jorge, Mariangel, Leizer o Santiago*).
   - La cabecera superior y las comandas creadas reflejarán de inmediato el nombre del usuario seleccionado.

---

## ✉️ Datos de Entrega

- **Asunto de Entrega:** `Entrega Unidad 3 - Electiva III - SICGOV Mobile - Good Vibes Tapas & Bar`
- **Destinatario:** `uptaebjoseescalona@gmail.com`
- **Profesor:** José Escalona
- **Institución:** UPTAEB — Barquisimeto, Venezuela
