import { logoutUser } from '../firebase/auth';
import './MainPage.css';

function MainPage({ user }) {
  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  return (
    <div className="main-container">
      <header className="main-header">
        <div className="header-content">
          <h1>HORARIOS UNDC</h1>
          <div className="user-section">
            <div className="user-info">
              {user.photoURL && (
                <img 
                  src={user.photoURL} 
                  alt="Avatar" 
                  className="user-avatar"
                />
              )}
              <div className="user-details">
                <p className="user-name">{user.displayName || 'Usuario'}</p>
                <p className="user-email">{user.email}</p>
              </div>
            </div>
            <button onClick={handleLogout} className="logout-button">
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>¡Bienvenido al Sistema de Horarios! 🎓</h2>
          <p>Has iniciado sesión correctamente con Google.</p>
        </div>

        <div className="info-cards">
          <div className="info-card">
            <div className="card-icon">✅</div>
            <h3>Autenticación Exitosa</h3>
            <p>Tu sesión está activa y segura</p>
          </div>

          <div className="info-card">
            <div className="card-icon">👤</div>
            <h3>Usuario Verificado</h3>
            <p>{user.email}</p>
          </div>

          <div className="info-card">
            <div className="card-icon">🔒</div>
            <h3>Conexión Segura</h3>
            <p>Protegido por Firebase Auth</p>
          </div>
        </div>

        <div className="status-section">
          <h3>Información de la Sesión</h3>
          <div className="status-details">
            <div className="status-item">
              <span className="label">Nombre:</span>
              <span className="value">{user.displayName || 'No disponible'}</span>
            </div>
            <div className="status-item">
              <span className="label">Email:</span>
              <span className="value">{user.email}</span>
            </div>
            <div className="status-item">
              <span className="label">ID de Usuario:</span>
              <span className="value">{user.uid}</span>
            </div>
            <div className="status-item">
              <span className="label">Proveedor:</span>
              <span className="value">Google</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default MainPage;
