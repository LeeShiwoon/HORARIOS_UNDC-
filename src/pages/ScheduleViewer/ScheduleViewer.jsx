import { useState, useEffect, useRef } from 'react';
import {
  checkConnection,
  getSchedules,
  getScheduleByCycle,
  downloadScheduleCSV,
  getLatestSchedule,
  saveSchedule,
  generateSchedules,
  checkGenerationProgress,
  cancelGeneration
} from '../../services/api';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import './ScheduleViewer.css';

function ScheduleViewer({ user, onNavigateBack }) {
  const [loading, setLoading] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState(null);
  const [selectedCycle, setSelectedCycle] = useState(null);
  const [scheduleData, setScheduleData] = useState(null);
  const [error, setError] = useState(null);
  const [showConnectionTest, setShowConnectionTest] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Estado para la barra de progreso
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fitness, setFitness] = useState(null); // Nuevo: Fitness Score
  const [generationStatus, setGenerationStatus] = useState(''); // 'running', 'completed', 'failed'
  const pollingIntervalRef = useRef(null);

  // Verificar conexión y estado inicial
  useEffect(() => {
    const init = async () => {
      await testConnection();

      // ESTRATEGIA: "Resume on Load"
      const savedJobId = localStorage.getItem('active_job_id');

      if (savedJobId) {
        console.log("🔄 Reanudando trabajo pendiente:", savedJobId);
        setIsGenerating(true);
        startPolling(savedJobId);
      } else {
        await loadLatestSchedule();
      }
    };
    init();

    return () => stopPolling();
  }, []);

  const stopPolling = () => {
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }
  };

  const testConnection = async () => {
    setError(null);
    const result = await checkConnection();
    setConnectionStatus(result);
  };

  const loadLatestSchedule = async () => {
    // Solo intentar cargar si no estamos ya cargando algo
    if (loading) return;

    try {
      setLoading(true);
      const result = await getLatestSchedule();

      if (result.success && result.data && result.data.exists && result.data.schedule) {
        setScheduleData(result.data.schedule);
        setSuccessMessage('📅 Horario cargado automáticamente.');
        setTimeout(() => setSuccessMessage(''), 3000);
      }
    } catch (err) {
      console.error("Error cargando último horario:", err);
      // No mostramos error aquí para no ser intrusivos al inicio
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateSchedule = async () => {
    if (!window.confirm('¿Estás seguro de generar un nuevo horario? Esto reemplazará la vista actual.')) return;

    setLoading(true); // Bloquea UI general
    setIsGenerating(true); // Activa vista de progreso
    setProgress(0);
    setFitness(null);
    setGenerationStatus('iniciando');
    setError(null);
    setSuccessMessage('');

    try {
      // 1. Iniciar el trabajo
      const startResult = await generateSchedules();

      if (startResult.success && startResult.data && startResult.data.job_id) {
        const jobId = startResult.data.job_id;

        // PERSISTENCIA: Guardar ID para reanudar si se recarga la página
        localStorage.setItem('active_job_id', jobId);

        setLoading(false); // LIBERAR UI para permitir cancelación
        startPolling(jobId);
      } else {
        throw new Error(startResult.message || 'No se recibió ID del trabajo');
      }
    } catch (err) {
      setError('Error al iniciar la generación: ' + err.message);
      setLoading(false);
      setIsGenerating(false);
      localStorage.removeItem('active_job_id');
    }
  };

  const startPolling = (jobId) => {
    // Evitar múltiples intervalos
    if (pollingIntervalRef.current) return;

    // Poll cada 1 segundos
    pollingIntervalRef.current = setInterval(async () => {
      try {
        const result = await checkGenerationProgress(jobId);

        if (result.success && result.data) {
          const { status, progress, fitness: currentFitness, result: finalResult } = result.data;

          setProgress(progress);
          setGenerationStatus(status);
          if (currentFitness !== undefined) setFitness(currentFitness);

          if (status === 'completed') {
            stopPolling();
            finishGeneration(finalResult);
            localStorage.removeItem('active_job_id'); // Limpiar persistencia
          } else if (status === 'failed') {
            stopPolling();
            setError('La generación falló en el servidor.');
            setLoading(false);
            setIsGenerating(false);
            localStorage.removeItem('active_job_id'); // Limpiar persistencia
          }
        }
      } catch (err) {
        console.error("Error polling progress:", err);

        // Manejo de error 404 (Job perdido/Servidor reiniciado)
        if (err.message && (err.message.includes('404') || err.message.includes('not found'))) {
          stopPolling();
          setIsGenerating(false);
          setLoading(false);
          localStorage.removeItem('active_job_id');
          console.warn("Trabajo no encontrado, limpiando sesión.");
        }
      }
    }, 1000);
  };

  const finishGeneration = (finalResult) => {
    setTimeout(() => {
      if (finalResult && finalResult.schedule) {
        setScheduleData(finalResult.schedule);
        setSuccessMessage('✨ ¡Nuevo horario generado con éxito!');
        setTimeout(() => setSuccessMessage(''), 5000);
      } else {
        setError('El proceso terminó pero no devolvió datos válidos.');
      }
      setLoading(false);
      setIsGenerating(false);
      setProgress(100);
    }, 500); // Pequeña pausa para ver el 100%
  };

  const handleSaveSchedule = async () => {
    if (!scheduleData) return;

    setLoading(true);
    setError(null);
    setSuccessMessage('');

    try {
      const result = await saveSchedule(scheduleData);

      if (result.success) {
        setSuccessMessage('💾 ¡Horario guardado en Google Sheets correctamente!');
        setTimeout(() => setSuccessMessage(''), 5000);
      } else {
        setError(result.message || 'Error al guardar el horario');
      }
    } catch (err) {
      console.error('Error saving schedule:', err);
      setError('Error al conectar con el servidor para guardar');
    } finally {
      setLoading(false);
    }
  };

  const handleLoadSchedules = async () => {
    setLoading(true);
    setError(null);
    setSelectedCycle(null);

    const result = await getSchedules();

    if (result.success) {
      setScheduleData(result.data);
    } else {
      setError(result.message);
    }

    setLoading(false);
  };

  const handleLoadCycleSchedule = async (cycle) => {
    setLoading(true);
    setError(null);
    setSelectedCycle(cycle);

    const result = await getScheduleByCycle(cycle);

    if (result.success) {
      setScheduleData(result.data);
    } else {
      setError(result.message);
    }

    setLoading(false);
  };

  const handleDownloadCSV = async (cycle = null) => {
    setLoading(true);
    const result = await downloadScheduleCSV(cycle);

    if (!result.success) {
      setError(result.message);
    }

    setLoading(false);
  };

  const handleCancelGeneration = async () => {
    if (!window.confirm('¿Deseas detener la generación? El proceso se cancelará en el servidor.')) return;

    // Obtener ID del trabajo actual
    const jobId = localStorage.getItem('active_job_id');

    // 1. Detener polling inmediatamente visualmente
    stopPolling();
    setIsGenerating(false);
    setLoading(false);
    setProgress(0);
    setGenerationStatus('cancelado');
    localStorage.removeItem('active_job_id');

    if (jobId) {
      try {
        // 2. Avisar al backend (fire and forget visualmente, pero importante)
        await cancelGeneration(jobId);
        setSuccessMessage('🛑 Generación cancelada correctamente.');
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (err) {
        console.error("Error al cancelar en servidor:", err);
      }
    }
  };

  const renderScheduleTable = () => {
    if (!scheduleData) return null;

    // Si los datos vienen como array de sesiones
    if (Array.isArray(scheduleData)) {
      return (
        <div className="schedule-table-container">
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Semestre</th>
                <th>Curso</th>
                <th>Docente</th>
                <th>Aula</th>
                <th>Día</th>
                <th>Hora Inicio</th>
                <th>Hora Fin</th>
                <th>Grupo</th>
              </tr>
            </thead>
            <tbody>
              {scheduleData.map((session, index) => (
                <tr key={index}>
                  <td>{session.ciclo || session.semestre || '-'}</td>
                  <td>{session.curso || session.clase}</td>
                  <td>{session.profesor}</td>
                  <td>{session.aula}</td>
                  <td>{session.dia}</td>
                  <td>{session.hora_inicio || session.horaInicio}</td>
                  <td>{session.hora_fin || session.horaFin}</td>
                  <td>{session.grupo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    // Si los datos vienen en otro formato
    return (
      <div className="schedule-data-viewer">
        <pre>{JSON.stringify(scheduleData, null, 2)}</pre>
      </div>
    );
  };

  return (
    <div className="schedule-viewer-container">
      {/* Header Reutilizable */}
      <Header user={user} />

      <div className="viewer-content">
        <div className="viewer-header">
          <div className="header-content-viewer">
            <h2>🔗 Visualizador de Horarios</h2>
            <p className="viewer-subtitle">Conectado al Algoritmo Genético Backend</p>
          </div>
          <div className="header-actions">
            <button onClick={onNavigateBack} className="btn-back">
              ← Volver al Inicio
            </button>
          </div>
        </div>

        {/* Estado de Conexión */}
        <div className="connection-section">
          <button
            onClick={() => setShowConnectionTest(!showConnectionTest)}
            className="btn-toggle-connection"
          >
            {showConnectionTest ? '▼' : '▶'} Estado de Conexión
          </button>

          {showConnectionTest && (
            <div className="connection-status-card">
              {connectionStatus === null ? (
                <div className="status-loading">
                  <div className="spinner-small"></div>
                  <p>Verificando conexión...</p>
                </div>
              ) : connectionStatus.success ? (
                <div className="status-success">
                  <span className="status-icon">✅</span>
                  <div>
                    <h4>Conexión Exitosa</h4>
                    <p>{connectionStatus.message}</p>
                  </div>
                </div>
              ) : (
                <div className="status-error">
                  <span className="status-icon">❌</span>
                  <div>
                    <h4>Error de Conexión</h4>
                    <p>{connectionStatus.message}</p>
                    <p className="error-detail">{connectionStatus.error}</p>
                  </div>
                </div>
              )}

              <button onClick={testConnection} className="btn-retry" disabled={loading}>
                🔄 Reintentar Conexión
              </button>
            </div>
          )}
        </div>

        {/* Acciones Principales */}
        <div className="main-actions-section">
          <div className="action-card generate-card">
            <h3>⚡ Generador</h3>
            <p>Ejecutar algoritmo genético para crear nuevos horarios.</p>
            <button
              onClick={handleGenerateSchedule}
              disabled={loading || !connectionStatus?.success || isGenerating}
              className="btn-primary btn-generate"
            >
              {isGenerating ? '⏳ Procesando...' : '🧬 Generar Nuevo Horario'}
            </button>
          </div>

          <div className="action-card save-card">
            <h3>💾 Persistencia</h3>
            <p>Guardar el horario actual en Google Sheets.</p>
            <button
              onClick={handleSaveSchedule}
              disabled={loading || !scheduleData || isGenerating}
              className={`btn-primary btn-save ${!scheduleData ? 'disabled' : ''}`}
            >
              {loading && !isGenerating ? '💾 Guardando...' : '✅ Guardar Cambios'}
            </button>
          </div>
        </div>

        {/* BARRA DE PROGRESO */}
        {isGenerating && (
          <div className="progress-section">
            <h3>🧬 Evolucionando Horarios...</h3>
            <div className="progress-bar-container">
              <div
                className="progress-bar-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="progress-stats">
              <span>Progreso: {Math.round(progress)}%</span>
              <span>Estado: {generationStatus === 'running' ? 'Optimizando...' : generationStatus}</span>
            </div>
            {fitness !== null && (
              <div className="fitness-display">
                <span className="fitness-label">Nivel de Optimización (Fitness):</span>
                <span className="fitness-value">{fitness}</span>
              </div>
            )}
            <div className="progress-actions" style={{ marginTop: '20px' }}>
              <button onClick={handleCancelGeneration} className="btn-cancel">
                🛑 Detener Proceso
              </button>
            </div>
            <p className="progress-hint">Esto puede tomar unos segundos. Por favor espera a que el algoritmo converja.</p>
          </div>
        )}

        {/* Controles de Carga */}
        <div className="controls-section">
          <h3>Filtros y Descargas</h3>

          <div className="controls-grid">
            <button
              onClick={handleLoadSchedules}
              disabled={loading || !connectionStatus?.success || isGenerating}
              className="btn-load-all"
            >
              📚 Ver Todo
            </button>

            <div className="cycle-buttons">
              <h4>Filtrar por Ciclo:</h4>
              <div className="cycle-grid">
                {[1, 2, 3, 4, 5, 6].map(cycle => (
                  <button
                    key={cycle}
                    onClick={() => handleLoadCycleSchedule(cycle)}
                    disabled={loading || !connectionStatus?.success || isGenerating}
                    className={`btn-cycle ${selectedCycle === cycle ? 'active' : ''}`}
                  >
                    {cycle}
                  </button>
                ))}
              </div>
            </div>

            <div className="download-section">
              <div className="download-buttons">
                <button
                  onClick={() => handleDownloadCSV()}
                  disabled={loading || !connectionStatus?.success || isGenerating}
                  className="btn-download"
                >
                  📥 CSV (Todo)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mensajes */}
        {error && (
          <div className="error-banner">
            <span className="error-icon">⚠️</span>
            <p>{error}</p>
            <button onClick={() => setError(null)} className="btn-close-error">✕</button>
          </div>
        )}

        {successMessage && (
          <div className="success-banner">
            <span className="success-icon">✨</span>
            <p>{successMessage}</p>
          </div>
        )}

        {/* Indicador de Carga */}
        {loading && (
          <div className="loading-overlay">
            <div className="loading-spinner"></div>
            <p>Procesando solicitud...</p>
          </div>
        )}

        {/* Visualización de Datos */}
        {scheduleData && !loading && (
          <div className="schedule-display-section">
            <div className="display-header">
              <h3>
                {selectedCycle
                  ? `Horario del Ciclo ${selectedCycle}`
                  : 'Vista Previa del Horario'}
              </h3>
              <span className="record-count badge">
                {Array.isArray(scheduleData) ? `${scheduleData.length} sesiones` : ''}
              </span>
              <button
                onClick={() => {
                  setScheduleData(null);
                  setSelectedCycle(null);
                }}
                className="btn-clear"
              >
                🗑️ Limpiar
              </button>
            </div>

            {renderScheduleTable()}
          </div>
        )}

        {/* Estado Vacío */}
        {!scheduleData && !loading && !error && (
          <div className="empty-state">
            <div className="empty-icon">👆</div>
            <h3>Comienza aquí</h3>
            <p>Usa los botones de arriba para <strong>Generar</strong> un nuevo horario o <strong>Cargar</strong> uno existente.</p>
          </div>
        )}
      </div>

      {/* Footer Reutilizable */}
      <Footer />
    </div>
  );
}

export default ScheduleViewer;
