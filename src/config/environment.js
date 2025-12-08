/**
 * ===== CONFIGURACIÓN CENTRALIZADA DE VARIABLES DE ENTORNO =====
 * 
 * Este archivo centraliza todas las variables de entorno de la aplicación.
 * Patrón de Diseño: Singleton Configuration Pattern
 * 
 * Ventajas:
 * - Un único punto de acceso a las configuraciones
 * - Validación centralizada de variables
 * - Fácil debugging y mantenimiento
 * - Type safety con JSDoc
 */

/**
 * Valida que una variable de entorno exista
 * @param {string} key - Nombre de la variable
 * @param {string} value - Valor de la variable
 * @returns {string} - El valor validado
 * @throws {Error} - Si la variable no existe
 */
const validateEnvVar = (key, value) => {
  if (!value) {
    throw new Error(
      `❌ Variable de entorno requerida no encontrada: ${key}\n` +
      `Por favor verifica tu archivo .env`
    );
  }
  return value;
};

/**
 * Configuración del Backend API
 */
export const API_CONFIG = {
  // URL base del backend
  BASE_URL: validateEnvVar(
    'VITE_API_BASE_URL',
    import.meta.env.VITE_API_BASE_URL
  ),

  // Timeout en milisegundos
  TIMEOUT: parseInt(import.meta.env.VITE_API_TIMEOUT || '30000', 10),

  // Número máximo de reintentos
  MAX_RETRIES: parseInt(import.meta.env.VITE_API_MAX_RETRIES || '3', 10),

  // Endpoints disponibles
  ENDPOINTS: {
    HEALTH: '/health',
    SCHEDULES: '/schedules',
    SCHEDULES_BY_CYCLE: '/schedules/cycle',
    GENERATE: '/generate',
    STATISTICS: '/statistics',
    DOWNLOAD_CSV: '/download/csv',
    SAVE: '/save',
    LATEST: '/schedule/latest',
    PROGRESS: '/progress',
    CANCEL: '/cancel',
  },
};

/**
 * Configuración de Firebase
 */
export const FIREBASE_CONFIG = {
  apiKey: validateEnvVar('VITE_FIREBASE_API_KEY', import.meta.env.VITE_FIREBASE_API_KEY),
  authDomain: validateEnvVar('VITE_FIREBASE_AUTH_DOMAIN', import.meta.env.VITE_FIREBASE_AUTH_DOMAIN),
  projectId: validateEnvVar('VITE_FIREBASE_PROJECT_ID', import.meta.env.VITE_FIREBASE_PROJECT_ID),
  storageBucket: validateEnvVar('VITE_FIREBASE_STORAGE_BUCKET', import.meta.env.VITE_FIREBASE_STORAGE_BUCKET),
  messagingSenderId: validateEnvVar('VITE_FIREBASE_MESSAGING_SENDER_ID', import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID),
  appId: validateEnvVar('VITE_FIREBASE_APP_ID', import.meta.env.VITE_FIREBASE_APP_ID),
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || '',
};

/**
 * Configuración de la Aplicación
 */
export const APP_CONFIG = {
  NAME: import.meta.env.VITE_APP_NAME || 'Sistema de Horarios EPIS-UNDC',
  VERSION: import.meta.env.VITE_APP_VERSION || '1.0.0',
  ENV: import.meta.env.VITE_APP_ENV || 'development',
  IS_DEVELOPMENT: import.meta.env.VITE_APP_ENV === 'development',
  IS_PRODUCTION: import.meta.env.VITE_APP_ENV === 'production',
  ENABLE_DEBUG_LOGS: import.meta.env.VITE_ENABLE_DEBUG_LOGS === 'true',
};

/**
 * Exporta toda la configuración
 */
export const config = {
  api: API_CONFIG,
  firebase: FIREBASE_CONFIG,
  app: APP_CONFIG,
};

export default config;
