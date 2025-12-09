import { useState, useCallback } from 'react';
import { auth } from '../lib/firebase';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_TIMEOUT = Number.parseInt(import.meta.env.VITE_API_TIMEOUT || '30000', 10);

/**
 * Hook para realizar peticiones a la API del backend
 * Incluye autenticación automática con Firebase
 */
export function useApi() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Obtener token de autenticación
  const getAuthToken = async () => {
    const user = auth.currentUser;
    if (!user) return null;
    return await user.getIdToken();
  };

  // Crear headers con autenticación
  const getHeaders = async () => {
    const token = await getAuthToken();
    const headers = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  };

  // Petición GET
  const get = useCallback(async (endpoint) => {
    setLoading(true);
    setError(null);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

      const headers = await getHeaders();
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'GET',
        headers,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      return { success: true, data };
    } catch (err) {
      const message = err.name === 'AbortError' 
        ? 'La petición tardó demasiado' 
        : err.message;
      setError(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  }, []);

  // Petición POST
  const post = useCallback(async (endpoint, body = {}) => {
    setLoading(true);
    setError(null);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

      const headers = await getHeaders();
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      return { success: true, data };
    } catch (err) {
      const message = err.name === 'AbortError' 
        ? 'La petición tardó demasiado' 
        : err.message;
      setError(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  }, []);

  // Verificar conexión con el backend
  const checkConnection = useCallback(async () => {
    return await get('/');
  }, [get]);

  // Limpiar error
  const clearError = () => setError(null);

  return {
    loading,
    error,
    get,
    post,
    checkConnection,
    clearError,
  };
}

export default useApi;
