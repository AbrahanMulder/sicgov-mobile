// Lógica de seguridad SIMULADA. Redux no es un sistema de autenticación seguro:
// las credenciales de esta app son ficticias y solo sirven para la demostración.

export const CLAVE_DEMO = 'Sicgov2026';

export const normalizarCorreo = correo => String(correo || '').trim().toLowerCase();

// Simula el código de 6 dígitos que el sistema web envía por correo (PHPMailer).
export const generarCodigoRecuperacion = () =>
  String(Math.floor(100000 + Math.random() * 900000));

export const coincideClave = (claveGuardada, claveIngresada) => claveGuardada === claveIngresada;
