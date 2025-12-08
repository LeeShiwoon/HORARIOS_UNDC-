/**
 * ===== CONSTANTES DE LA APLICACIÓN =====
 * 
 * Centraliza todas las constantes para evitar "magic numbers" y "magic strings"
 * Patrón: Constants Pattern
 */

/**
 * Ciclos académicos disponibles
 */
export const CYCLES = {
  I: 'I',
  II: 'II',
  III: 'III',
  IV: 'IV',
  V: 'V',
  VI: 'VI',
};

/**
 * Lista de ciclos ordenada
 */
export const CYCLES_LIST = Object.values(CYCLES);

/**
 * Estados de carga/petición
 */
export const REQUEST_STATUS = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error',
};

/**
 * Códigos de respuesta HTTP
 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
};

/**
 * Mensajes de error comunes
 */
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Error de red. Verifica tu conexión a internet.',
  SERVER_ERROR: 'Error del servidor. Por favor intenta más tarde.',
  TIMEOUT_ERROR: 'La petición tardó demasiado tiempo. Intenta nuevamente.',
  UNKNOWN_ERROR: 'Ocurrió un error inesperado.',
  CONNECTION_REFUSED: 'No se pudo conectar al servidor. Verifica que el backend esté activo.',
  CORS_ERROR: 'Error de CORS. El servidor rechazó la petición.',
};

/**
 * Mensajes de éxito
 */
export const SUCCESS_MESSAGES = {
  CONNECTION_OK: 'Conexión exitosa con el servidor',
  DATA_LOADED: 'Datos cargados correctamente',
  FILE_DOWNLOADED: 'Archivo descargado exitosamente',
};

/**
 * Colores institucionales
 */
export const COLORS = {
  PRIMARY_BLUE: '#003087',
  PRIMARY_GREEN: '#228b22',
  PRIMARY_RED: '#dc143c',
  GOLD: '#d4af37',
  WHITE: '#ffffff',
  LIGHT_GRAY: '#f0f4f8',
  DARK_GRAY: '#555',
};

/**
 * Configuración de timeout para diferentes operaciones
 */
export const TIMEOUTS = {
  DEFAULT: 30000,      // 30 segundos
  LONG: 60000,         // 1 minuto
  SHORT: 10000,        // 10 segundos
  DEBOUNCE: 300,       // 300ms para debounce
};

/**
 * Límites de paginación
 */
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
  MIN_PAGE_SIZE: 10,
};

/**
 * Vistas/Rutas de la aplicación
 */
export const VIEWS = {
  MAIN: 'main',
  SCHEDULES: 'schedules',
  LOGIN: 'login',
};

/**
 * Tipos de archivos soportados
 */
export const FILE_TYPES = {
  CSV: 'text/csv',
  PDF: 'application/pdf',
  JSON: 'application/json',
};

/**
 * Regex patterns comunes
 */
export const PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^\+?[\d\s-()]+$/,
};

export default {
  CYCLES,
  CYCLES_LIST,
  REQUEST_STATUS,
  HTTP_STATUS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  COLORS,
  TIMEOUTS,
  PAGINATION,
  VIEWS,
  FILE_TYPES,
  PATTERNS,
};
