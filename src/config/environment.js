/**
 * ===== CONFIGURACIÓN DE VARIABLES DE ENTORNO =====
 * 
 * Centraliza el acceso a variables de entorno con validación
 * 
 * Buenas prácticas:
 * - Valida que las variables requeridas existan
 * - Proporciona valores por defecto seguros
 * - Detecta el entorno (desarrollo/producción)
 * - Exporta configuración inmutable (Object.freeze)
 * - Logging claro en desarrollo
 * 
 * SEGURIDAD:
 * - Las credenciales de Firebase son PÚBLICAS (así funciona Firebase)
 * - La protección real está en las Firebase Security Rules
 * - El backend valida tokens JWT en cada request
 */

/**
 * Obtiene una variable de entorno con validación
 * @param {string} key - Nombre de la variable
 * @param {string} defaultValue - Valor por defecto (opcional)
 * @param {boolean} required - Si es requerida (lanza error si no existe)
 * @returns {string} - Valor de la variable
 */
const getEnvVar = (key, defaultValue = '', required = false) => {
  const value = import.meta.env[key];
  
  // En desarrollo, mostrar warning si falta variable requerida
  if (!value && required && import.meta.env.DEV) {
    console.warn(`⚠️ Variable de entorno requerida no encontrada: ${key}`);
    if (!defaultValue) {
      throw new Error(`❌ Variable de entorno requerida: ${key}\nAgrega esta variable a tu archivo .env`);
    }
  }
  
  // En producción, lanzar error si falta variable crítica sin default
  if (!value && required && import.meta.env.PROD && !defaultValue) {
    throw new Error(`❌ Variable de entorno requerida en producción: ${key}\nConfigúrala en Netlify: Site settings → Environment variables`);
  }
  
  return value || defaultValue;
};

/**
 * Configuración de la API del Backend
 */
export const API_CONFIG = Object.freeze({
  // URL base del backend (Cloud Run)
  BASE_URL: getEnvVar('VITE_API_BASE_URL', '', true),
  
  // Timeout para peticiones HTTP (milisegundos)
  TIMEOUT: parseInt(getEnvVar('VITE_API_TIMEOUT', '30000'), 10),
  
  // Número máximo de reintentos en caso de error
  MAX_RETRIES: parseInt(getEnvVar('VITE_API_MAX_RETRIES', '3'), 10),
  
  // Endpoints del backend
  ENDPOINTS: Object.freeze({
    SCHEDULES: '/horarios',
    SCHEDULES_BY_CYCLE: '/horarios/ciclo',
    GENERATE: '/generar',
    STATISTICS: '/estadisticas',
    DOWNLOAD_CSV: '/descargar/csv',
  }),
});

/**
 * Configuración de Firebase
 * NOTA: Estas credenciales son PÚBLICAS y seguras de exponer
 * La seguridad se maneja con Firebase Security Rules y validación de tokens
 */
export const FIREBASE_CONFIG = Object.freeze({
  apiKey: getEnvVar('VITE_FIREBASE_API_KEY', '', true),
  authDomain: getEnvVar('VITE_FIREBASE_AUTH_DOMAIN', '', true),
  projectId: getEnvVar('VITE_FIREBASE_PROJECT_ID', '', true),
  storageBucket: getEnvVar('VITE_FIREBASE_STORAGE_BUCKET', '', true),
  messagingSenderId: getEnvVar('VITE_FIREBASE_MESSAGING_SENDER_ID', '', true),
  appId: getEnvVar('VITE_FIREBASE_APP_ID', '', true),
  measurementId: getEnvVar('VITE_FIREBASE_MEASUREMENT_ID', ''),
});

/**
 * Configuración general de la aplicación
 */
export const APP_CONFIG = Object.freeze({
  // Entorno actual (development, production, preview)
  ENV: getEnvVar('VITE_APP_ENV', import.meta.env.MODE),
  
  // Nombre de la aplicación
  NAME: getEnvVar('VITE_APP_NAME', 'Sistema de Horarios EPIS-UNDC'),
  
  // Versión de la aplicación
  VERSION: getEnvVar('VITE_APP_VERSION', '1.0.0'),
  
  // Habilitar logs de debug
  ENABLE_DEBUG_LOGS: getEnvVar('VITE_ENABLE_DEBUG_LOGS', 'false') === 'true',
  
  // Flags del entorno
  IS_DEV: import.meta.env.DEV,
  IS_PROD: import.meta.env.PROD,
  MODE: import.meta.env.MODE,
});

/**
 * Log de configuración en desarrollo
 */
if (APP_CONFIG.IS_DEV && APP_CONFIG.ENABLE_DEBUG_LOGS) {
  console.group('🔧 Configuración de la Aplicación');
  console.log('Entorno:', APP_CONFIG.ENV);
  console.log('Modo:', APP_CONFIG.MODE);
  console.log('Backend URL:', API_CONFIG.BASE_URL);
  console.log('Firebase Project:', FIREBASE_CONFIG.projectId);
  console.log('Debug Logs:', APP_CONFIG.ENABLE_DEBUG_LOGS);
  console.groupEnd();
}

/**
 * Validación de configuración crítica
 */
if (!API_CONFIG.BASE_URL && import.meta.env.PROD) {
  throw new Error('❌ VITE_API_BASE_URL no está configurada en producción');
}

if (!FIREBASE_CONFIG.apiKey && import.meta.env.PROD) {
  throw new Error('❌ VITE_FIREBASE_API_KEY no está configurada en producción');
}

// Exportar todo en un objeto (opcional, para importar todo junto)
export default {
  API_CONFIG,
  FIREBASE_CONFIG,
  APP_CONFIG,
};
