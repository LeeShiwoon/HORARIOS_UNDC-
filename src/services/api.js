/**
 * ===== SERVICIO API - BACKEND ALGORITMO GENÉTICO =====
 * 
 * Capa de abstracción para comunicación con el backend
 * Arquitectura: Service Layer Pattern + Repository Pattern
 * 
 * Características:
 * - Variables de entorno centralizadas
 * - Autenticación con Firebase (token JWT en headers)
 * - Logging automático de peticiones
 * - Manejo robusto de errores
 * - Reintentos automáticos
 * - Timeout configurables
 * - Detección de problemas de red/CORS
 */

import { API_CONFIG } from '../config/environment.js';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '../constants/index.js';
import { logger } from '../utils/logger.js';
import { auth } from '../firebase/config.js';
import {
  fetchWithRetry,
  createAbortController,
  parseJSON,
  buildURL,
  detectNetworkError,
  JSON_HEADERS,
  isServerReachable,
} from '../utils/http.js';

/**
 * Obtiene el token de autenticación de Firebase del usuario actual
 * @returns {Promise<string|null>} - Token JWT o null si no está autenticado
 */
const getAuthToken = async () => {
  try {
    const user = auth.currentUser;

    if (!user) {
      logger.warn('⚠️ No hay usuario autenticado');
      return null;
    }

    const token = await user.getIdToken();
    logger.debug('🔑 Token de autenticación obtenido');
    return token;
  } catch (error) {
    logger.error('Error al obtener token de autenticación:', error);
    return null;
  }
};

/**
 * Crea los headers con autenticación
 * @returns {Promise<object>} - Headers con token de autenticación
 */
const getAuthHeaders = async () => {
  const token = await getAuthToken();

  const headers = { ...JSON_HEADERS };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
    logger.debug('✅ Headers con autenticación configurados');
  } else {
    logger.warn('⚠️ Headers sin autenticación (sin usuario logueado)');
  }

  return headers;
};

/**
 * Clase ApiService - Servicio principal de comunicación con el backend
 */
class ApiService {
  constructor() {
    this.baseURL = API_CONFIG.BASE_URL;
    this.timeout = API_CONFIG.TIMEOUT;
  }

  /**
   * Método genérico para peticiones GET
   * @private
   * @param {string} endpoint - Endpoint a consultar
   * @param {object} params - Query parameters
   * @returns {Promise<object>} - Respuesta formateada
   */
  async _get(endpoint, params = {}) {
    const url = buildURL(`${this.baseURL}${endpoint}`, params);
    const controller = createAbortController(this.timeout);

    try {
      logger.request('GET', url);
      logger.time(`GET ${endpoint}`);

      // Obtener headers con autenticación
      const headers = await getAuthHeaders();

      const response = await fetchWithRetry(url, {
        method: 'GET',
        headers,
        signal: controller.signal,
      });

      const data = await parseJSON(response);

      logger.response(response.status, url, data);
      logger.timeEnd(`GET ${endpoint}`);
      logger.success(`Petición exitosa a ${endpoint}`);

      return {
        success: true,
        data,
        message: SUCCESS_MESSAGES.DATA_LOADED,
      };
    } catch (error) {
      logger.error(`Error en GET ${endpoint}:`, error);
      logger.timeEnd(`GET ${endpoint}`);

      return this._handleError(error);
    }
  }

  /**
   * Método genérico para peticiones POST
   * @private
   * @param {string} endpoint - Endpoint a consultar
   * @param {object} body - Datos a enviar
   * @returns {Promise<object>} - Respuesta formateada
   */
  async _post(endpoint, body = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const controller = createAbortController(this.timeout);

    try {
      logger.request('POST', url, body);
      logger.time(`POST ${endpoint}`);

      // Obtener headers con autenticación
      const headers = await getAuthHeaders();

      const response = await fetchWithRetry(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
        signal: controller.signal,
      });

      const data = await parseJSON(response);

      logger.response(response.status, url, data);
      logger.timeEnd(`POST ${endpoint}`);
      logger.success(`Petición exitosa a ${endpoint}`);

      return {
        success: true,
        data,
        message: SUCCESS_MESSAGES.DATA_LOADED,
      };
    } catch (error) {
      logger.error(`Error en POST ${endpoint}:`, error);
      logger.timeEnd(`POST ${endpoint}`);

      return this._handleError(error);
    }
  }

  /**
   * Maneja errores de forma centralizada
   * @private
   * @param {Error} error - Error capturado
   * @returns {object} - Objeto de error formateado
   */
  _handleError(error) {
    const errorMessage = detectNetworkError(error);

    logger.error('Error detectado:', {
      nombre: error.name,
      mensaje: error.message,
      stack: error.stack,
      interpretación: errorMessage,
    });

    return {
      success: false,
      error: error.message,
      message: errorMessage,
      details: {
        name: error.name,
        status: error.status || null,
        statusText: error.statusText || null,
      },
    };
  }

  /**
   * Verifica la conexión con el servidor
   * @returns {Promise<object>} - Estado de la conexión
   */
  async checkConnection() {
    logger.info('🔍 Verificando conexión con el backend...');
    logger.info(`📡 URL: ${this.baseURL}`);

    // Verificar si hay usuario autenticado
    const user = auth.currentUser;
    if (!user) {
      logger.error('❌ No hay usuario autenticado');
      return {
        success: false,
        error: 'No authenticated user',
        message: '❌ Debes iniciar sesión para acceder al backend',
        details: {
          authenticated: false,
          url: this.baseURL,
        },
      };
    }

    logger.success(`✅ Usuario autenticado: ${user.email}`);

    // Primero verifica si el servidor es alcanzable
    const reachable = await isServerReachable(this.baseURL);

    if (!reachable) {
      logger.error('❌ El servidor no es alcanzable');
      return {
        success: false,
        error: 'Server unreachable',
        message: ERROR_MESSAGES.CONNECTION_REFUSED,
        details: {
          url: this.baseURL,
          reachable: false,
          authenticated: true,
        },
      };
    }

    logger.success('✅ Servidor alcanzable, probando endpoint raíz con autenticación...');
    return this._get('/');
  }

  /**
   * Obtiene todos los horarios
   * @param {object} params - Parámetros de filtrado
   * @returns {Promise<object>} - Horarios
   */
  async getSchedules(params = {}) {
    logger.info('📅 Obteniendo horarios...');
    return this._get(API_CONFIG.ENDPOINTS.SCHEDULES, params);
  }

  /**
   * Obtiene horario por ciclo específico
   * @param {string} ciclo - Ciclo (I, II, III, IV, V, VI)
   * @returns {Promise<object>} - Horario del ciclo
   */
  async getScheduleByCycle(ciclo) {
    logger.info(`📅 Obteniendo horario del ciclo ${ciclo}...`);
    return this._get(`${API_CONFIG.ENDPOINTS.SCHEDULES_BY_CYCLE}/${ciclo}`);
  }

  /**
   * Genera nuevos horarios con el algoritmo genético
   * @param {object} config - Configuración del algoritmo
   * @returns {Promise<object>} - Resultado de la generación
   */
  async generateSchedules(config = {}) {
    logger.info('⚙️ Generando horarios con algoritmo genético...');
    logger.debug('Configuración:', config);
    return this._post(API_CONFIG.ENDPOINTS.GENERATE, config);
  }

  /**
   * Consulta el progreso de la generación
   * @param {string} jobId - ID del trabajo de generación
   * @returns {Promise<object>} - Estado del progreso
   */
  async checkGenerationProgress(jobId) {
    // No logueamos cada poll para no saturar la consola
    return this._get(`${API_CONFIG.ENDPOINTS.PROGRESS}/${jobId}`);
  }

  /**
   * Cancela un trabajo de generación en curso
   * @param {string} jobId - ID del trabajo a cancelar
   * @returns {Promise<object>} - Resultado de la cancelación
   */
  async cancelGeneration(jobId) {
    logger.warn(`🛑 Solicitando cancelación del trabajo ${jobId}...`);
    return this._post(`${API_CONFIG.ENDPOINTS.CANCEL}/${jobId}`);
  }

  async getStatistics() {
    logger.info('📊 Obteniendo estadísticas...');
    return this._get(API_CONFIG.ENDPOINTS.STATISTICS);
  }

  /**
   * Obtiene el último horario generado
   * @returns {Promise<object>} - Último horario
   */
  async getLatestSchedule() {
    logger.info('🔄 Recuperando último horario...');
    return this._get(API_CONFIG.ENDPOINTS.LATEST);
  }

  /**
   * Guarda el horario actual
   * @param {Array} schedule - Lista de sesiones a guardar
   * @returns {Promise<object>} - Resultado del guardado
   */
  async saveSchedule(schedule) {
    logger.info('💾 Guardando horario...');
    return this._post(API_CONFIG.ENDPOINTS.SAVE, { schedule });
  }

  /**
   * Descarga horarios en formato CSV
   * @param {string} ciclo - Ciclo a descargar (opcional)
   * @returns {Promise<object>} - Blob del archivo CSV
   */
  async downloadScheduleCSV(ciclo = null) {
    logger.info(`💾 Descargando CSV${ciclo ? ` del ciclo ${ciclo}` : ' de todos los ciclos'}...`);

    const params = ciclo ? { ciclo } : {};
    const url = buildURL(`${this.baseURL}${API_CONFIG.ENDPOINTS.DOWNLOAD_CSV}`, params);
    const controller = createAbortController(this.timeout);

    try {
      logger.request('GET', url);

      // Obtener headers con autenticación
      const headers = await getAuthHeaders();

      const response = await fetchWithRetry(url, {
        method: 'GET',
        headers,
        signal: controller.signal,
      });

      const blob = await response.blob();

      logger.success('Archivo CSV descargado exitosamente');

      return {
        success: true,
        data: blob,
        message: SUCCESS_MESSAGES.FILE_DOWNLOADED,
      };
    } catch (error) {
      logger.error('Error al descargar CSV:', error);
      return this._handleError(error);
    }
  }

  /**
   * Diagnóstico completo del sistema
   * @returns {Promise<object>} - Estado del sistema
   */
  async diagnose() {
    logger.group('🔬 DIAGNÓSTICO DEL SISTEMA');

    const diagnosis = {
      timestamp: new Date().toISOString(),
      backend: {
        url: this.baseURL,
        reachable: false,
        responding: false,
        latency: null,
      },
      network: {
        online: navigator.onLine,
      },
      configuration: {
        timeout: this.timeout,
        maxRetries: API_CONFIG.MAX_RETRIES,
      },
    };

    // Test 1: ¿Está online el navegador?
    logger.info(`1️⃣ Navigator online: ${navigator.onLine ? '✅ Sí' : '❌ No'}`);

    // Test 2: ¿Es alcanzable el servidor?
    const startTime = performance.now();
    const reachable = await isServerReachable(this.baseURL);
    const endTime = performance.now();

    diagnosis.backend.reachable = reachable;
    diagnosis.backend.latency = reachable ? Math.round(endTime - startTime) : null;

    logger.info(`2️⃣ Servidor alcanzable: ${reachable ? '✅ Sí' : '❌ No'}`);
    if (reachable) {
      logger.info(`   Latencia: ${diagnosis.backend.latency}ms`);
    }

    // Test 3: ¿Responde el endpoint raíz?
    if (reachable) {
      const connectionResult = await this.checkConnection();
      diagnosis.backend.responding = connectionResult.success;

      logger.info(`3️⃣ Endpoint raíz responde: ${connectionResult.success ? '✅ Sí' : '❌ No'}`);

      if (!connectionResult.success) {
        logger.error('   Error:', connectionResult.message);
        diagnosis.error = connectionResult;
      }
    }

    logger.info('📋 Diagnóstico completo:');
    logger.table(diagnosis);
    logger.groupEnd();

    return diagnosis;
  }
}

// Exporta una instancia única (Singleton)
export const apiService = new ApiService();

// Exporta métodos individuales para compatibilidad con código existente
export const checkConnection = () => apiService.checkConnection();
export const getSchedules = (params) => apiService.getSchedules(params);
export const getScheduleByCycle = (ciclo) => apiService.getScheduleByCycle(ciclo);
export const generateSchedules = (config) => apiService.generateSchedules(config);
export const getStatistics = () => apiService.getStatistics();
export const downloadScheduleCSV = (ciclo) => apiService.downloadScheduleCSV(ciclo);
export const getLatestSchedule = () => apiService.getLatestSchedule();
export const saveSchedule = (schedule) => apiService.saveSchedule(schedule);
export const checkGenerationProgress = (jobId) => apiService.checkGenerationProgress(jobId);
export const cancelGeneration = (jobId) => apiService.cancelGeneration(jobId);

// Exporta la función de diagnóstico
export const diagnoseSystem = () => apiService.diagnose();

export default apiService;
