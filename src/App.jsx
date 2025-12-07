import { useState, useEffect } from 'react';
import { onAuthStateChange } from './firebase/auth';
import Login from './components/Login';
import MainPage from './components/MainPage';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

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

  return (
    <div className="app">
      {user ? <MainPage user={user} /> : <Login />}
    </div>
  );
}

export default App;
