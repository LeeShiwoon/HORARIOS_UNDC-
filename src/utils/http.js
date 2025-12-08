/**
 * ===== UTILIDADES HTTP =====
 * 
 * Funciones helper para manejo de peticiones HTTP
 * Incluye manejo de errores, timeouts, y reintentos
 */

import { API_CONFIG } from '../config/environment.js';
import { HTTP_STATUS, ERROR_MESSAGES } from '../constants/index.js';
import { logger } from './logger.js';

/**
 * Clase para errores HTTP personalizados
 */
export class HTTPError extends Error {
  constructor(message, status, statusText, response = null) {
    super(message);
    this.name = 'HTTPError';
    this.status = status;
    this.statusText = statusText;
    this.response = response;
  }
}

/**
 * Detecta el tipo de error de red
 * @param {Error} error - Error capturado
 * @returns {string} - Mensaje de error apropiado
 */
export const detectNetworkError = (error) => {
  // Error de CORS
  if (error.message.includes('CORS') || error.message.includes('blocked')) {
    return ERROR_MESSAGES.CORS_ERROR;
  }

  // Error de timeout
  if (error.name === 'AbortError' || error.message.includes('timeout')) {
    return ERROR_MESSAGES.TIMEOUT_ERROR;
  }

  // Error de conexión rechazada
  if (
    error.message.includes('Failed to fetch') ||
    error.message.includes('Network request failed') ||
    error.message.includes('NetworkError')
  ) {
    return ERROR_MESSAGES.CONNECTION_REFUSED;
  }

  // Error genérico de red
  if (error.message.includes('network')) {
    return ERROR_MESSAGES.NETWORK_ERROR;
  }

  // Error desconocido
  return ERROR_MESSAGES.UNKNOWN_ERROR;
};

/**
 * Crea un AbortController con timeout
 * @param {number} timeout - Tiempo en milisegundos
 * @returns {AbortController} - Controller para cancelar la petición
 */
export const createAbortController = (timeout = API_CONFIG.TIMEOUT) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  // Limpia el timeout cuando se complete la petición
  controller.signal.addEventListener('abort', () => {
    clearTimeout(timeoutId);
  });

  return controller;
};

/**
 * Realiza una petición HTTP con reintentos automáticos
 * @param {string} url - URL de la petición
 * @param {object} options - Opciones de fetch
 * @param {number} retries - Número de reintentos restantes
 * @returns {Promise<Response>} - Respuesta de la petición
 */
export const fetchWithRetry = async (
  url,
  options = {},
  retries = API_CONFIG.MAX_RETRIES
) => {
  try {
    logger.debug(`Intento de petición a: ${url} (Reintentos restantes: ${retries})`);
    
    const response = await fetch(url, options);
    
    if (!response.ok) {
      throw new HTTPError(
        `HTTP ${response.status}: ${response.statusText}`,
        response.status,
        response.statusText,
        response
      );
    }

    return response;
  } catch (error) {
    // Si no quedan reintentos o es un error del cliente (4xx), lanza el error
    if (retries <= 0 || (error.status >= 400 && error.status < 500)) {
      throw error;
    }

    // Si es un error del servidor (5xx) o de red, reintenta
    logger.warn(`Reintentando petición... (${retries - 1} intentos restantes)`);
    await sleep(1000); // Espera 1 segundo antes de reintentar
    return fetchWithRetry(url, options, retries - 1);
  }
};

/**
 * Función sleep para esperas
 * @param {number} ms - Milisegundos a esperar
 * @returns {Promise<void>}
 */
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Parsea la respuesta JSON de forma segura
 * @param {Response} response - Respuesta de fetch
 * @returns {Promise<any>} - Datos parseados
 */
export const parseJSON = async (response) => {
  const text = await response.text();
  
  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch (error) {
    logger.error('Error al parsear JSON:', text);
    throw new Error('Respuesta del servidor no es JSON válido');
  }
};

/**
 * Construye una URL con query parameters
 * @param {string} baseUrl - URL base
 * @param {object} params - Parámetros query
 * @returns {string} - URL completa
 */
export const buildURL = (baseUrl, params = {}) => {
  const url = new URL(baseUrl);
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      url.searchParams.append(key, String(value));
    }
  });

  return url.toString();
};

/**
 * Verifica si el servidor está accesible
 * @param {string} url - URL a verificar
 * @returns {Promise<boolean>} - true si está accesible
 */
export const isServerReachable = async (url) => {
  try {
    const controller = createAbortController(5000); // 5 segundos de timeout
    const response = await fetch(url, {
      method: 'HEAD',
      signal: controller.signal,
    });
    return response.ok;
  } catch (error) {
    logger.error('Servidor no accesible:', error.message);
    return false;
  }
};

/**
 * Headers por defecto para peticiones JSON
 */
export const JSON_HEADERS = {
  'Content-Type': 'application/json',
  'Accept': 'application/json',
};

export default {
  HTTPError,
  detectNetworkError,
  createAbortController,
  fetchWithRetry,
  sleep,
  parseJSON,
  buildURL,
  isServerReachable,
  JSON_HEADERS,
};
