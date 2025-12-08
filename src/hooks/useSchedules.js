import { useState, useCallback } from 'react';
import { useApi } from './useApi';

/**
 * Hook para gestión de horarios
 * Encapsula toda la lógica de fetch y manipulación de horarios
 */
export function useSchedules() {
  const { get, loading: apiLoading, error: apiError } = useApi();
  const [schedules, setSchedules] = useState(null);
  const [selectedCycle, setSelectedCycle] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState(null);

  // Verificar conexión con el backend
  const checkConnection = useCallback(async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/health`);
      if (response.ok) {
        setConnectionStatus({ success: true, message: 'Conexión establecida con el servidor' });
      } else {
        setConnectionStatus({ success: false, message: 'El servidor no responde correctamente' });
      }
    } catch (err) {
      setConnectionStatus({ 
        success: false, 
        message: 'No se pudo conectar al servidor',
        error: err.message 
      });
    }
  }, []);

  // Cargar todos los horarios
  const loadSchedules = useCallback(async () => {
    const result = await get('/horarios');
    if (result.success) {
      setSchedules(result.data);
    }
    return result;
  }, [get]);

  // Cargar horario por ciclo
  const loadByCycle = useCallback(async (cycle) => {
    setSelectedCycle(cycle);
    const result = await get(`/horarios/ciclo/${cycle}`);
    if (result.success) {
      setSchedules(result.data);
    }
    return result;
  }, [get]);

  // Descargar CSV
  const downloadCSV = useCallback(async (cycle = null) => {
    const endpoint = cycle 
      ? `/descargar/csv?ciclo=${cycle}` 
      : '/descargar/csv';
    
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}${endpoint}`);
      if (!response.ok) throw new Error('Error al descargar');
      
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
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, []);

  // Limpiar datos
  const clearSchedules = useCallback(() => {
    setSchedules(null);
    setSelectedCycle(null);
  }, []);

  return {
    schedules,
    selectedCycle,
    connectionStatus,
    loading: apiLoading,
    error: apiError,
    loadSchedules,
    loadByCycle,
    downloadCSV,
    clearSchedules,
    checkConnection,
  };
}

export default useSchedules;
