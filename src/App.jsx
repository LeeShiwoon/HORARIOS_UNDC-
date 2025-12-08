import { useState, useEffect } from 'react';
import { onAuthStateChange } from './firebase/auth';
import Login from './components/Login';
import MainPage from './components/MainPage';
import ScheduleViewer from './components/ScheduleViewer/ScheduleViewer';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('main'); // 'main' o 'schedules'

  useEffect(() => {
    const unsubscribe = onAuthStateChange((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Cargando...</p>
      </div>
    );
  }

  const renderContent = () => {
    if (currentView === 'schedules') {
      return <ScheduleViewer user={user} onNavigateBack={() => setCurrentView('main')} />;
    }
    return <MainPage user={user} onNavigateToSchedules={() => setCurrentView('schedules')} />;
  };

  return (
    <div className="app">
      {user ? renderContent() : <Login />}
    </div>
  );
}

export default App;
