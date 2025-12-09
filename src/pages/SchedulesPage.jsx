/**
 * SchedulesPage - Página de visualización de horarios
 * Conecta con el backend del algoritmo genético
 */
import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Header, Footer } from '../components/layout';
import { Button, Card, Alert, Spinner } from '../components/ui';
import { useSchedules } from '../hooks';

function SchedulesPage({ onNavigateBack }) {
  const { 
    schedules, 
    loading, 
    error, 
    connectionStatus, 
    loadSchedules, 
    loadByCycle, 
    downloadCSV,
    checkConnection 
  } = useSchedules();
  
  const [selectedCycle, setSelectedCycle] = useState(null);
  const [showConnectionTest, setShowConnectionTest] = useState(false);

  // Verificar conexión al montar
  useEffect(() => {
    checkConnection();
  }, []);

  const handleLoadCycle = (cycle) => {
    setSelectedCycle(cycle);
    loadByCycle(cycle);
  };

  const cycles = [
    { num: 1, label: 'I' },
    { num: 2, label: 'II' },
    { num: 3, label: 'III' },
    { num: 4, label: 'IV' },
    { num: 5, label: 'V' },
    { num: 6, label: 'VI' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Header de la página */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              🔗 Visualizador de Horarios
            </h2>
            <p className="text-gray-500">Conectado al Algoritmo Genético Backend</p>
          </div>
          <Button variant="outline" onClick={onNavigateBack}>
            ← Volver al Inicio
          </Button>
        </div>

        {/* Estado de Conexión */}
        <Card className="mb-6">
          <button 
            onClick={() => setShowConnectionTest(!showConnectionTest)}
            className="flex items-center gap-2 font-medium text-gray-700 hover:text-[var(--undc-blue)] transition-colors"
          >
            <span>{showConnectionTest ? '▼' : '▶'}</span>
            Estado de Conexión
            {connectionStatus?.success && (
              <span className="ml-2 w-3 h-3 bg-green-500 rounded-full"></span>
            )}
            {connectionStatus?.success === false && (
              <span className="ml-2 w-3 h-3 bg-red-500 rounded-full"></span>
            )}
          </button>
          
          {showConnectionTest && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <ConnectionStatusDisplay 
                connectionStatus={connectionStatus} 
              />
              
              <Button 
                variant="outline" 
                size="sm" 
                onClick={checkConnection} 
                disabled={loading}
                className="mt-4"
              >
                🔄 Reintentar Conexión
              </Button>
            </div>
          )}
        </Card>

        {/* Error global */}
        {error && (
          <Alert variant="error" className="mb-6">
            {error}
          </Alert>
        )}

        {/* Controles de Carga */}
        <Card className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Cargar Horarios</h3>
          
          <div className="space-y-6">
            {/* Cargar todos */}
            <Button 
              onClick={loadSchedules}
              disabled={loading || !connectionStatus?.success}
              loading={loading}
              className="w-full sm:w-auto"
            >
              📚 Cargar Todos los Horarios
            </Button>

            {/* Por ciclo */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-3">Cargar por Ciclo:</h4>
              <div className="flex flex-wrap gap-2">
                {cycles.map(({ num, label }) => (
                  <Button
                    key={num}
                    variant={selectedCycle === num ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => handleLoadCycle(num)}
                    disabled={loading || !connectionStatus?.success}
                  >
                    Ciclo {label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Descargar CSV */}
            {schedules && (
              <div className="pt-4 border-t border-gray-200">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Exportar:</h4>
                <div className="flex flex-wrap gap-2">
                  <Button 
                    variant="secondary" 
                    size="sm"
                    onClick={() => downloadCSV()}
                    disabled={loading}
                  >
                    📥 Descargar CSV Completo
                  </Button>
                  {selectedCycle && (
                    <Button 
                      variant="secondary" 
                      size="sm"
                      onClick={() => downloadCSV(selectedCycle)}
                      disabled={loading}
                    >
                      📥 CSV Ciclo {cycles.find(c => c.num === selectedCycle)?.label}
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Loading state */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-12">
            <Spinner size="lg" />
            <p className="text-gray-500 mt-4">Cargando horarios...</p>
          </div>
        )}

        {/* Tabla de horarios */}
        {!loading && schedules && (
          <Card>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              📊 Horarios Generados
              {selectedCycle && (
                <span className="ml-2 text-[var(--undc-blue)]">
                  - Ciclo {cycles.find(c => c.num === selectedCycle)?.label}
                </span>
              )}
            </h3>
            
            {Array.isArray(schedules) ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[var(--undc-blue)] text-white">
                      <th className="px-4 py-3 text-left font-medium">Curso</th>
                      <th className="px-4 py-3 text-left font-medium">Profesor</th>
                      <th className="px-4 py-3 text-left font-medium">Aula</th>
                      <th className="px-4 py-3 text-left font-medium">Día</th>
                      <th className="px-4 py-3 text-left font-medium">Hora Inicio</th>
                      <th className="px-4 py-3 text-left font-medium">Hora Fin</th>
                      <th className="px-4 py-3 text-left font-medium">Grupo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {schedules.map((session) => (
                      <tr 
                        key={`${session.curso || session.clase}-${session.dia}-${session.hora_inicio || session.horaInicio}-${session.aula}`}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-4 py-3 font-medium text-gray-800">
                          {session.curso || session.clase}
                        </td>
                        <td className="px-4 py-3 text-gray-600">{session.profesor}</td>
                        <td className="px-4 py-3 text-gray-600">{session.aula}</td>
                        <td className="px-4 py-3 text-gray-600">{session.dia}</td>
                        <td className="px-4 py-3 text-gray-600">
                          {session.hora_inicio || session.horaInicio}
                        </td>
                        <td className="px-4 py-3 text-gray-600">
                          {session.hora_fin || session.horaFin}
                        </td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-1 bg-blue-100 text-[var(--undc-blue)] rounded text-xs font-medium">
                            {session.grupo}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                
                <div className="mt-4 text-sm text-gray-500 text-center">
                  Total: {schedules.length} sesiones
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 p-4 rounded-lg overflow-auto max-h-96">
                <pre className="text-xs text-gray-700">
                  {JSON.stringify(schedules, null, 2)}
                </pre>
              </div>
            )}
          </Card>
        )}

        {/* Estado vacío */}
        {!loading && !schedules && !error && (
          <Card className="text-center py-12">
            <span className="text-6xl mb-4 block">📋</span>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No hay horarios cargados
            </h3>
            <p className="text-gray-500 mb-6">
              Usa los controles de arriba para cargar los horarios generados por el algoritmo.
            </p>
            <Button 
              onClick={loadSchedules}
              disabled={!connectionStatus?.success}
            >
              Cargar Horarios
            </Button>
          </Card>
        )}
      </main>

      <Footer />
    </div>
  );
}

SchedulesPage.propTypes = {
  onNavigateBack: PropTypes.func.isRequired,
};

// Componente auxiliar para mostrar el estado de conexión
function ConnectionStatusDisplay({ connectionStatus }) {
  if (connectionStatus === null) {
    return (
      <div className="flex items-center gap-3 text-gray-500">
        <Spinner size="sm" />
        <p>Verificando conexión...</p>
      </div>
    );
  }

  if (connectionStatus.success) {
    return (
      <div className="flex items-start gap-3 text-green-700">
        <span className="text-2xl">✅</span>
        <div>
          <h4 className="font-semibold">Conexión Exitosa</h4>
          <p className="text-sm">{connectionStatus.message}</p>
          <code className="text-xs bg-gray-200 px-2 py-1 rounded mt-2 inline-block">
            {import.meta.env.VITE_API_BASE_URL}
          </code>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 text-red-700">
      <span className="text-2xl">❌</span>
      <div>
        <h4 className="font-semibold">Error de Conexión</h4>
        <p className="text-sm">{connectionStatus.message}</p>
        {connectionStatus.error && (
          <p className="text-xs text-red-500 mt-1">{connectionStatus.error}</p>
        )}
      </div>
    </div>
  );
}

ConnectionStatusDisplay.propTypes = {
  connectionStatus: PropTypes.shape({
    success: PropTypes.bool,
    message: PropTypes.string,
    error: PropTypes.string,
  }),
};

export default SchedulesPage;
