// Reglas de validación reutilizables (React Hook Form).
// Los formatos replican los de la versión web (app/Helpers/RegexHelper.php).

export const REGEX = {
  cedula: /^[VEve]-\d{7,9}$/,
  telefono: /^\d{4}-\d{7}$/,
  correo: /^[a-zA-Z0-9][a-zA-Z0-9._%+-]{1,63}@[a-zA-Z0-9][a-zA-Z0-9.-]{1,50}\.(com|es|mx|co\.uk|org|net)$/,
  persona: /^[a-zA-ZÁÉÍÓÚÜáéíóúüñÑ ]+$/,
  objeto: /^[0-9 a-zA-ZÁÉÍÓÚÜáéíóúüñÑ\-]+$/,
  fecha: /^\d{4}-\d{2}-\d{2}$/,
  hora: /^([01]\d|2[0-3]):[0-5]\d$/,
  codigo: /^\d{6}$/,
  codigoPromo: /^[A-Z0-9]{4,12}$/,
};

export const hoyISO = () => new Date().toISOString().slice(0, 10);

export const ahoraHHMM = () => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
};

export const esFechaValida = valor => {
  if (!REGEX.fecha.test(valor)) return false;
  const [y, m, d] = valor.split('-').map(Number);
  const fecha = new Date(Date.UTC(y, m - 1, d));
  return fecha.getUTCFullYear() === y && fecha.getUTCMonth() === m - 1 && fecha.getUTCDate() === d;
};

const reqMsg = campo => `${campo} es obligatorio`;

export const reglas = {
  nombre: (campo = 'El nombre', min = 3, max = 60) => ({
    required: reqMsg(campo),
    minLength: { value: min, message: `${campo} debe tener al menos ${min} caracteres` },
    maxLength: { value: max, message: `${campo} no puede superar ${max} caracteres` },
    pattern: { value: REGEX.persona, message: `${campo} solo admite letras y espacios` },
    validate: v => v.trim().length >= min || `${campo} debe tener al menos ${min} caracteres`,
  }),

  cedula: (obligatoria = true) => ({
    ...(obligatoria ? { required: 'La cédula es obligatoria' } : {}),
    pattern: { value: REGEX.cedula, message: 'Formato de cédula inválido (Ej: V-12345678)' },
  }),

  telefono: (obligatorio = true) => ({
    ...(obligatorio ? { required: 'El teléfono es obligatorio' } : {}),
    pattern: { value: REGEX.telefono, message: 'Formato inválido (Ej: 0412-1234567)' },
  }),

  correo: () => ({
    required: 'El correo electrónico es obligatorio',
    pattern: { value: REGEX.correo, message: 'Ingrese un correo válido (Ej: nombre@dominio.com)' },
  }),

  clave: () => ({
    required: 'La contraseña es obligatoria',
    minLength: { value: 8, message: 'La contraseña debe tener al menos 8 caracteres' },
    maxLength: { value: 30, message: 'La contraseña no puede superar 30 caracteres' },
    validate: v =>
      (/[A-Za-z]/.test(v) && /\d/.test(v)) || 'La contraseña debe combinar letras y números',
  }),

  texto: (campo, min = 3, max = 200, obligatorio = true) => ({
    ...(obligatorio ? { required: reqMsg(campo) } : {}),
    minLength: { value: min, message: `${campo} debe tener al menos ${min} caracteres` },
    maxLength: { value: max, message: `${campo} no puede superar ${max} caracteres` },
  }),

  objeto: (campo, min = 3, max = 65) => ({
    required: reqMsg(campo),
    minLength: { value: min, message: `${campo} debe tener al menos ${min} caracteres` },
    maxLength: { value: max, message: `${campo} no puede superar ${max} caracteres` },
    pattern: { value: REGEX.objeto, message: `${campo} contiene caracteres no permitidos` },
  }),

  numero: (campo, min, max, { entero = true } = {}) => ({
    required: reqMsg(campo),
    validate: v => {
      const n = Number(String(v).replace(',', '.'));
      if (Number.isNaN(n)) return `${campo} debe ser un valor numérico`;
      if (entero && !Number.isInteger(n)) return `${campo} debe ser un número entero`;
      if (n < min || n > max) return `${campo} debe estar entre ${min} y ${max}`;
      return true;
    },
  }),

  fecha: (campo = 'La fecha') => ({
    required: reqMsg(campo),
    validate: v => esFechaValida(v) || `${campo} debe tener formato AAAA-MM-DD y ser real`,
  }),

  hora: (campo = 'La hora') => ({
    required: reqMsg(campo),
    pattern: { value: REGEX.hora, message: `${campo} debe tener formato HH:MM (24 h)` },
  }),

  requerido: campo => ({ required: reqMsg(campo) }),
};
