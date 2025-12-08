/**
 * App.jsx - Componente principal de la aplicación
 * Usa AuthContext para manejar autenticación
 */
import { useState } from 'react';
import { useAuth } from './context';
import { LoginPage, DashboardPage, SchedulesPage } from './pages';
import { Spinner } from './components/ui';

function App() {
  const { user, loading } = useAuth();
  const [currentView, setCurrentView] = useState('main'); // 'main' o 'schedules'

  // Pantalla de carga mientras verifica autenticación
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[var(--undc-blue)] to-gray-900 flex flex-col items-center justify-center">
        <Spinner size="lg" />
        <p className="text-white mt-4">Cargando...</p>
      </div>
    );
  }

  // Usuario no autenticado -> Login
  if (!user) {
    return <LoginPage />;
  }

  // Usuario autenticado -> Navegación entre páginas
  if (currentView === 'schedules') {
    return (
      <SchedulesPage 
        onNavigateBack={() => setCurrentView('main')} 
      />
    );
  }

  return (
    <DashboardPage 
      onNavigateToSchedules={() => setCurrentView('schedules')} 
    />
  );
}

export default App;
