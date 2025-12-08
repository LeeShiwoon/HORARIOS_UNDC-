/**
 * API Service - Comunicación con el backend del Algoritmo Genético
 * Servicio simplificado para llamadas HTTP con autenticación
 */
import { auth } from '../lib/firebase';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const TIMEOUT = 30000;

/**
 * Obtiene el token de autenticación del usuario actual
 */
const getAuthToken = async () => {
  try {
    const user = auth.currentUser;
    if (!user) return null;
    return await user.getIdToken();
  } catch (error) {
    console.error('Error al obtener token:', error);
    return null;
  }
};

/**
 * Crea headers con autenticación
 */
const createHeaders = async () => {
  const token = await getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

/**
 * Fetch con timeout
 */
const fetchWithTimeout = async (url, options = {}) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT);
  
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
};

/**
 * Verificar conexión con el backend
 */
export const checkConnection = async () => {
  try {
    const response = await fetchWithTimeout(`${API_BASE_URL}/health`);
    if (response.ok) {
      return { success: true, message: 'Conexión establecida' };
    }
    return { success: false, message: 'El servidor no responde correctamente' };
  } catch (error) {
    return { 
      success: false, 
      message: 'No se pudo conectar al servidor',
      error: error.message 
    };
  }
};

/**
 * Obtener todos los horarios
 */
export const getSchedules = async () => {
  try {
    const headers = await createHeaders();
    const response = await fetchWithTimeout(`${API_BASE_URL}/horarios`, { headers });
    
    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    return { 
      success: false, 
      message: 'Error al cargar horarios',
      error: error.message 
    };
  }
};

/**
 * Obtener horarios por ciclo
 */
export const getScheduleByCycle = async (cycle) => {
  try {
    const headers = await createHeaders();
    const response = await fetchWithTimeout(`${API_BASE_URL}/horarios/ciclo/${cycle}`, { headers });
    
    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    return { 
      success: false, 
      message: `Error al cargar horarios del ciclo ${cycle}`,
      error: error.message 
    };
  }
};

/**
 * Descargar horarios en CSV
 */
export const downloadScheduleCSV = async (cycle = null) => {
  try {
    const endpoint = cycle 
      ? `${API_BASE_URL}/descargar/csv?ciclo=${cycle}`
      : `${API_BASE_URL}/descargar/csv`;
    
    const response = await fetchWithTimeout(endpoint);
    
    if (!response.ok) {
      throw new Error('Error al descargar');
    }
    
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = cycle ? `horario_ciclo_${cycle}.csv` : 'horarios.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    return { success: true };
  } catch (error) {
    return { 
      success: false, 
      message: 'Error al descargar CSV',
      error: error.message 
    };
  }
};

// Export default para compatibilidad
export default {
  checkConnection,
  getSchedules,
  getScheduleByCycle,
  downloadScheduleCSV,
};
