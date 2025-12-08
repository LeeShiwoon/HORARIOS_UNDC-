import { useState, useEffect } from 'react';
import {
  checkConnection,
  getSchedules,
  getScheduleByCycle,
  downloadScheduleCSV,
  getLatestSchedule,
  saveSchedule,
  generateSchedules
} from '../../services/api';
import Header from '../common/Header';
import Footer from '../common/Footer';
import './ScheduleViewer.css';

function ScheduleViewer({ user, onNavigateBack }) {
  const [loading, setLoading] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState(null);
  const [selectedCycle, setSelectedCycle] = useState(null);
  const [scheduleData, setScheduleData] = useState(null);
  const [error, setError] = useState(null);
  const [showConnectionTest, setShowConnectionTest] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Verificar conexión y cargar horario existente al montar
  useEffect(() => {
    const init = async () => {
      await testConnection();
      await loadLatestSchedule();
    };
    init();
  }, []);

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

    setLoading(true);
    setError(null);
    setSuccessMessage('');

    try {
      const result = await generateSchedules();

      if (result.success) {
        setScheduleData(result.data.schedule);
        setSuccessMessage('✨ ¡Nuevo horario generado con éxito!');
        setTimeout(() => setSuccessMessage(''), 5000);
      } else {
        setError(result.message || 'Error al generar el horario');
      }
    } catch (err) {
      setError('Error inesperado al generar el horario');
    } finally {
      setLoading(false);
    }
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
              disabled={loading || !connectionStatus?.success}
              className="btn-primary btn-generate"
            >
              {loading ? '⚙️ Procesando...' : '🧬 Generar Nuevo Horario'}
            </button>
          </div>

          <div className="action-card save-card">
            <h3>💾 Persistencia</h3>
            <p>Guardar el horario actual en Google Sheets.</p>
            <button
              onClick={handleSaveSchedule}
              disabled={loading || !scheduleData}
              className={`btn-primary btn-save ${!scheduleData ? 'disabled' : ''}`}
            >
              {loading ? '💾 Guardando...' : '✅ Guardar Cambios'}
            </button>
          </div>
        </div>

        {/* Controles de Carga */}
        <div className="controls-section">
          <h3>Filtros y Descargas</h3>

          <div className="controls-grid">
            <button
              onClick={handleLoadSchedules}
              disabled={loading || !connectionStatus?.success}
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
                    disabled={loading || !connectionStatus?.success}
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
                  disabled={loading || !connectionStatus?.success}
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
