# SICGOV Mobile — Good Vibes Tapas & Bar

**Proyecto sociotecnológico:** SICGOV (Sistema de Información Complementario Good Vibes) — versión móvil
**Universidad Politécnica Territorial de Lara "Andrés Eloy Blanco" (UPTAEB)** · PNF en Informática
**Unidad curricular:** Electiva III · **Evaluación:** Unidad 3 — Adapters (20 pts / 20 %)
**Docente:** Prof. José Escalona
**Sección:** _(completar)_
**Repositorio web original:** [SICGOV](https://github.com/JorgeCabrera2003/SICGOV)

---

## Descripción

**SICGOV Mobile** es la adaptación móvil, hecha con **React Native (Expo)**, del sistema web SICGOV, que apoya la
administración del restaurante temático **Good Vibes Tapas & Bar**. Permite al personal operar el salón y la
administración desde el teléfono:

- **Salón, menú, comandas y reservaciones:** plano de mesas por área, catálogo gastronómico, punto de venta móvil
  (subtotal + 16 % IVA, ciclo *Pendiente → Preparando → Listo → Entregado → Pagado*) y agenda de reservas.
- **Módulos administrativos (uno por integrante):** personal, permisos laborales, inventario de insumos,
  control de asistencia y promociones.
- **Acceso seguro simulado:** inicio de sesión y recuperación de contraseña en 3 pasos (correo → código → nueva clave),
  igual que el flujo de la versión web.

> Según los lineamientos de la evaluación, no hay backend ni base de datos: **Redux Toolkit funciona como base de
> datos simulada en memoria** y los datos se reinician al cerrar la app. Las credenciales son **ficticias**.

## Integrantes

| Integrante | Rol en el sistema | Módulo móvil asignado |
| :--- | :--- | :--- |
| **Jorge Cabrera** | Administrador | Personal (`EmpleadosScreen` / `EmpleadoFormScreen`) |
| **Mariangel Bokor** | Administrador | Permisos laborales (`PermisosScreen` / `PermisoFormScreen`) |
| **Leizer Torrealba** | Cocinero | Inventario de insumos (`InsumosScreen` / `InsumoFormScreen`) |
| **Abrahan Rodriguez** | Mesonero | Control de asistencia (`AsistenciaScreen` / `AsistenciaFormScreen`) |
| **Santiago Coello** | Mesonero | Promociones (`PromocionesScreen` / `PromocionFormScreen`) |

Además, todo el equipo comparte las pantallas base: Inicio, Salón, Menú, Reservas, Comandas, Perfil, Login y Recuperar contraseña.

## Instalación y ejecución

Requisitos: Node.js 18+ y la app **Expo Go** en el teléfono (o un emulador Android/iOS).

```bash
git clone https://github.com/AbrahanMulder/sicgov-mobile.git
cd sicgov-mobile
npm install
npx expo start
```

Escanee el QR con Expo Go (Android) o la cámara (iOS). Con `a` abre el emulador Android y con `w` el navegador.

### Credenciales de demostración (ficticias)

| Usuario | Correo | Rol |
| :--- | :--- | :--- |
| Abrahan Rodriguez | `abrahan@goodvibes.com` | Mesonero |
| Jorge Cabrera | `jorge@goodvibes.com` | Administrador |
| Mariangel Bokor | `mariangel@goodvibes.com` | Administrador |
| Leizer Torrealba | `leizer@goodvibes.com` | Cocinero |
| Santiago Coello | `santiago@goodvibes.com` | Mesonero |

Contraseña de todos: `Sicgov2026`. En la pantalla de login basta tocar un usuario para autocompletar.
Los administradores tienen acciones extra (aprobar permisos, activar/desactivar personal, registro manual de asistencia, activar promociones).

## Mapa de pantallas y navegación (React Navigation)

```
Stack (sin sesión)                  Stack (con sesión)
├── Login                           ├── MainTabs (Bottom Tabs)
└── RecuperarClave (3 pasos)        │   ├── Inicio · Salón · Menú · Reservas
                                    │   └── Más (hub de módulos)
                                    ├── CrearPedido · DetallePedido · CrearReservacion
                                    ├── Perfil
                                    ├── Empleados → EmpleadoForm
                                    ├── Permisos → PermisoForm
                                    ├── Insumos → InsumoForm
                                    ├── Asistencia → AsistenciaForm
                                    └── Promociones → PromocionForm
```

- El navegador cambia de flujo según `state.auth.isAuthenticated`.
- Navegación programática (`navigation.navigate`, `goBack`) en todas las pantallas.
- **Parámetros entre pantallas:** `DetallePedido { pedidoId }`, `CrearPedido { mesaId }`, `PermisoForm { empleadoId }`
  (desde Personal) y `Login { correo }` (desde Recuperar contraseña).

## Cumplimiento de la rúbrica

| Criterio | Dónde verlo |
| :--- | :--- |
| **Componentes funcionales y reutilizables** (2) | `src/components/`: `CustomInput`, `CustomButton`, `StatCard`, `StatusBadge`, `HeaderBar`, `ScreenHeader`, `FormLayout`, `ModuleLayout`, `ModuleCard`, `FilterPills`, `ChoiceField`, `SearchBar`, `EmptyState`. Se comunican por props. |
| **React Navigation** (3) | `src/routes/AppNavigator.jsx` (Stack con flujo público/privado) y `BottomTabNavigator.jsx` (Tabs). |
| **React Hook Form + validaciones** (3) | Todos los formularios usan `useForm`, `Controller`/`control`, `handleSubmit` y `formState.errors` (vía `CustomInput` y `ChoiceField`). Reglas reutilizables en `src/config/validation.js`. |
| **Redux Toolkit** (4) | `src/store/index.js` (`configureStore`, `Provider` en `App.jsx`) y 11 slices con `createSlice`; `useSelector`/`useDispatch` desde hooks y pantallas. |
| **Custom Hook** (2) | `src/hooks/`: `useAuth`, `useSearch`, `useEmpleados`, `usePermisos`, `useInsumos`, `useAsistencia`, `usePromociones`, `useOrders`, `useTables`, `useTheme`. |
| **Estilos y estructura** (2) | `StyleSheet.create` en todos los componentes; tema claro/oscuro en `src/config/theme.js`; carpetas separadas por responsabilidad. |

### Formularios y validaciones

Los formatos replican los de la versión web (`RegexHelper.php`).

| Formulario | Validaciones principales |
| :--- | :--- |
| **Login** | Correo con formato válido; contraseña obligatoria, 8–30 caracteres, letras y números. Verifica el usuario en Redux. |
| **Recuperar contraseña** | Correo existente → código de 6 dígitos → nueva contraseña (mín. 8, letras y números) con confirmación idéntica. |
| **Empleado** | Nombre solo letras (3–60); cédula `V-12345678` única; correo válido y único; teléfono `0412-1234567`; cargo y fecha obligatorios. |
| **Permiso laboral** | Empleado y tipo obligatorios; fechas reales `AAAA-MM-DD`; fin ≥ inicio; motivo 10–200 caracteres. |
| **Insumo** | Nombre 3–65 y único; categoría, unidad y proveedor obligatorios; stock 0–9999; stock mínimo 1–9999 (enteros). |
| **Asistencia** | Empleado y estatus obligatorios; horas `HH:MM` (24 h); la salida debe ser posterior a la entrada. |
| **Promoción** | Título 3–65; código `A-Z0-9` de 4–12 y único; descripción 10–200; descuento 1–100 %; vigencia no pasada. |
| **Reservación** | Nombre, cédula y teléfono con formato; comensales 1–20; fecha no pasada; hora `HH:MM`. |
| **Comanda** | Nombre 3–60; cédula opcional con formato; al menos un platillo y una mesa disponible. |

Ningún formulario envía datos si hay errores; los mensajes aparecen bajo cada campo.

## Estructura del proyecto

```
SICGOV_Mobile/
├── App.jsx                 # Provider de Redux + NavigationContainer
├── index.js · app.json · package.json
├── assets/                 # Iconos y splash
└── src/
    ├── components/         # Componentes reutilizables
    ├── config/             # theme.js (estilos) y validation.js (reglas de formularios)
    ├── hooks/              # Custom Hooks
    ├── routes/             # AppNavigator (Stack) y BottomTabNavigator (Tabs)
    ├── security/           # Lógica de autenticación simulada
    ├── store/              # configureStore + slices/
    └── views/              # Pantallas
```

## Guía rápida para la demostración

1. **Login:** toque "Jorge" en las credenciales de demostración e inicie sesión. Pruebe con una contraseña incorrecta para ver el error.
2. **Recuperar contraseña:** "¿Olvidó su contraseña?" → correo → código (se muestra en pantalla como correo simulado) → nueva clave → vuelva a entrar con ella.
3. **Inicio / Salón / Menú / Reservas:** métricas en vivo, filtro por áreas, creación de comandas y reservas.
4. **Pestaña Más:** acceda a cada módulo, use la búsqueda y los filtros, y cree registros con el botón de la cabecera.
5. **Estado global compartido:** registre un empleado en *Personal* y verifique que aparece al solicitar un permiso o registrar asistencia;
   el contador de cada tarjeta de *Más* se actualiza al instante.
6. **Modo oscuro:** botón de luna/sol en la cabecera o en *Perfil*.

## Datos de entrega

- **Destinatario:** `uptaebjoseescalona@gmail.com`
- **Asunto:** `Evaluación Unidad 3 – Electiva III – SICGOV Mobile`
- **Contenido:** nombre del proyecto, nombres y apellidos de los integrantes, sección y enlace de este repositorio.
