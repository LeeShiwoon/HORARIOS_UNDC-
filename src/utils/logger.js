/**
 * ===== SISTEMA DE LOGGING Y DEBUGGING =====
 * 
 * Utilidad para logging centralizado con niveles de severidad
 * Patrón: Facade Pattern + Strategy Pattern
 * 
 * Características:
 * - Logs con colores y emojis para fácil identificación
 * - Se desactiva automáticamente en producción
 * - Niveles: debug, info, warn, error, success
 * - Timestamps automáticos
 */

import { APP_CONFIG } from '../config/environment.js';

/**
 * Clase Logger para debugging y monitoreo
 */
class Logger {
  constructor() {
    this.enabled = APP_CONFIG.ENABLE_DEBUG_LOGS;
    this.prefix = `[${APP_CONFIG.NAME}]`;
  }

  /**
   * Formatea la fecha y hora actual
   * @returns {string} - Timestamp formateado
   */
  getTimestamp() {
    const now = new Date();
    return now.toLocaleTimeString('es-PE', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      fractionalSecondDigits: 3,
    });
  }

  /**
   * Log de debugging (solo en desarrollo)
   * @param {...any} args - Argumentos a loguear
   */
  debug(...args) {
    if (!this.enabled) return;
    console.log(
      `%c🔍 ${this.prefix} [${this.getTimestamp()}] DEBUG`,
      'color: #6c757d; font-weight: bold',
      ...args
    );
  }

  /**
   * Log informativo
   * @param {...any} args - Argumentos a loguear
   */
  info(...args) {
    if (!this.enabled) return;
    console.log(
      `%cℹ️ ${this.prefix} [${this.getTimestamp()}] INFO`,
      'color: #0dcaf0; font-weight: bold',
      ...args
    );
  }

  /**
   * Log de advertencia
   * @param {...any} args - Argumentos a loguear
   */
  warn(...args) {
    if (!this.enabled) return;
    console.warn(
      `%c⚠️ ${this.prefix} [${this.getTimestamp()}] WARN`,
      'color: #ffc107; font-weight: bold',
      ...args
    );
  }

  /**
   * Log de error
   * @param {...any} args - Argumentos a loguear
   */
  error(...args) {
    // Los errores siempre se muestran, incluso en producción
    console.error(
      `%c❌ ${this.prefix} [${this.getTimestamp()}] ERROR`,
      'color: #dc3545; font-weight: bold',
      ...args
    );
  }

  /**
   * Log de éxito
   * @param {...any} args - Argumentos a loguear
   */
  success(...args) {
    if (!this.enabled) return;
    console.log(
      `%c✅ ${this.prefix} [${this.getTimestamp()}] SUCCESS`,
      'color: #198754; font-weight: bold',
      ...args
    );
  }

  /**
   * Log de petición HTTP
   * @param {string} method - Método HTTP
   * @param {string} url - URL de la petición
   * @param {object} data - Datos enviados (opcional)
   */
  request(method, url, data = null) {
    if (!this.enabled) return;
    console.group(
      `%c🌐 ${this.prefix} [${this.getTimestamp()}] HTTP ${method.toUpperCase()}`,
      'color: #0d6efd; font-weight: bold'
    );
    console.log('URL:', url);
    if (data) console.log('Data:', data);
    console.groupEnd();
  }

  /**
   * Log de respuesta HTTP
   * @param {number} status - Código de estado HTTP
   * @param {string} url - URL de la petición
   * @param {object} data - Datos recibidos
   */
  response(status, url, data = null) {
    if (!this.enabled) return;
    const isSuccess = status >= 200 && status < 300;
    const emoji = isSuccess ? '✅' : '❌';
    const color = isSuccess ? '#198754' : '#dc3545';

    console.group(
      `%c${emoji} ${this.prefix} [${this.getTimestamp()}] HTTP ${status}`,
      `color: ${color}; font-weight: bold`
    );
    console.log('URL:', url);
    if (data) console.log('Response:', data);
    console.groupEnd();
  }

  /**
   * Log de tabla (útil para arrays de objetos)
   * @param {Array} data - Datos a mostrar en tabla
   */
  table(data) {
    if (!this.enabled) return;
    console.table(data);
  }

  /**
   * Agrupa logs relacionados
   * @param {string} label - Etiqueta del grupo
   */
  group(label) {
    if (!this.enabled) return;
    console.group(`📦 ${this.prefix} ${label}`);
  }

  /**
   * Cierra un grupo de logs
   */
  groupEnd() {
    if (!this.enabled) return;
    console.groupEnd();
  }

  /**
   * Mide el tiempo de ejecución de una función
   * @param {string} label - Etiqueta del timer
   */
  time(label) {
    if (!this.enabled) return;
    console.time(`⏱️ ${this.prefix} ${label}`);
  }

  /**
   * Termina la medición de tiempo
   * @param {string} label - Etiqueta del timer
   */
  timeEnd(label) {
    if (!this.enabled) return;
    console.timeEnd(`⏱️ ${this.prefix} ${label}`);
  }
}

// Exporta una instancia única (Singleton)
export const logger = new Logger();

export default logger;
