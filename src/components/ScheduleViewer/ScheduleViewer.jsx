import { useState, useEffect } from 'react';
import { checkConnection, getSchedules, getScheduleByCycle, downloadScheduleCSV } from '../../services/api';
import Header from '../common/Header';
import Footer from '../common/Footer';
import './ScheduleViewer.css';
import.meta.env.VITE_API_BASE_URL

function ScheduleViewer({ user, onNavigateBack }) {
  const [loading, setLoading] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState(null);
  const [selectedCycle, setSelectedCycle] = useState(null);
  const [scheduleData, setScheduleData] = useState(null);
  const [error, setError] = useState(null);
  const [showConnectionTest, setShowConnectionTest] = useState(false);

  // Verificar conexión al montar el componente
  useEffect(() => {
    testConnection();
  }, []);

  const testConnection = async () => {
    setLoading(true);
    setError(null);
    const result = await checkConnection();
    setConnectionStatus(result);
    setLoading(false);
  };

  const handleLoadSchedules = async () => {
    setLoading(true);
    setError(null);
    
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
                <th>Curso</th>
                <th>Profesor</th>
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

    // Si los datos vienen en otro formato (objeto con estructura diferente)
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
                  <code className="api-url">{import.meta.env.VITE_API_BASE_URL}</code>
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

      {/* Controles de Carga */}
      <div className="controls-section">
        <h3>Cargar Horarios</h3>
        
        <div className="controls-grid">
          <button 
            onClick={handleLoadSchedules}
            disabled={loading || !connectionStatus?.success}
            className="btn-load-all"
          >
            {loading ? '⏳ Cargando...' : '📚 Cargar Todos los Horarios'}
          </button>

          <div className="cycle-buttons">
            <h4>Cargar por Ciclo:</h4>
            <div className="cycle-grid">
              {[1, 2, 3, 4, 5, 6].map(cycle => (
                <button
                  key={cycle}
                  onClick={() => handleLoadCycleSchedule(cycle)}
                  disabled={loading || !connectionStatus?.success}
                  className={`btn-cycle ${selectedCycle === cycle ? 'active' : ''}`}
                >
                  Ciclo {cycle === 1 ? 'I' : cycle === 2 ? 'II' : cycle === 3 ? 'III' : cycle === 4 ? 'IV' : cycle === 5 ? 'V' : 'VI'}
                </button>
              ))}
            </div>
          </div>

          <div className="download-section">
            <h4>Descargar CSV:</h4>
            <div className="download-buttons">
              <button 
                onClick={() => handleDownloadCSV()}
                disabled={loading || !connectionStatus?.success}
                className="btn-download"
              >
                📥 Descargar Todo
              </button>
              {selectedCycle && (
                <button 
                  onClick={() => handleDownloadCSV(selectedCycle)}
                  disabled={loading || !connectionStatus?.success}
                  className="btn-download"
                >
                  📥 Descargar Ciclo {selectedCycle}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mensajes de Error */}
      {error && (
        <div className="error-banner">
          <span className="error-icon">⚠️</span>
          <p>{error}</p>
          <button onClick={() => setError(null)} className="btn-close-error">✕</button>
        </div>
      )}

      {/* Indicador de Carga */}
      {loading && (
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
          <p>Cargando datos del servidor...</p>
        </div>
      )}

      {/* Visualización de Datos */}
      {scheduleData && !loading && (
        <div className="schedule-display-section">
          <div className="display-header">
            <h3>
              {selectedCycle 
                ? `Horario del Ciclo ${selectedCycle}` 
                : 'Todos los Horarios'}
            </h3>
            <button 
              onClick={() => {
                setScheduleData(null);
                setSelectedCycle(null);
              }}
              className="btn-clear"
            >
              🗑️ Limpiar Vista
            </button>
          </div>
          
          {renderScheduleTable()}

          <div className="data-info">
            <p>
              <strong>Total de sesiones:</strong> {
                Array.isArray(scheduleData) ? scheduleData.length : 'N/A'
              }
            </p>
          </div>
        </div>
      )}

      {/* Estado Vacío */}
      {!scheduleData && !loading && !error && (
        <div className="empty-state">
          <div className="empty-icon">📅</div>
          <h3>No hay horarios cargados</h3>
          <p>Selecciona una opción arriba para cargar y visualizar los horarios generados por el algoritmo genético</p>
        </div>
      )}
      </div>

      {/* Footer Reutilizable */}
      <Footer />
    </div>
  );
}

export default ScheduleViewer;
