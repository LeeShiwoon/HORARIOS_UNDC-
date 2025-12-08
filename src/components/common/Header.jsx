import { useState } from 'react';
import { logoutUser } from '../../firebase/auth';
import logo from '../../assets/images/logo/logo.png';
import './Header.css';

function Header({ user }) {
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  const cancelLogout = () => {
    setShowLogoutModal(false);
  };

  return (
    <>
      {/* Modal de Confirmación de Logout */}
      {showLogoutModal && (
        <div className="modal-overlay" onClick={cancelLogout}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>⚠️ Confirmar Cierre de Sesión</h3>
            </div>
            <div className="modal-body">
              <p>¿Estás seguro que deseas cerrar sesión?</p>
              <p className="modal-user-info">Usuario: {user?.email}</p>
            </div>
            <div className="modal-footer">
              <button onClick={cancelLogout} className="btn-cancel">
                Cancelar
              </button>
              <button onClick={confirmLogout} className="btn-confirm">
                Sí, Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header Principal */}
      <header className="app-header">
        <div className="header-top">
          <p>Universidad Nacional de Cañete - Escuela Profesional de Ingeniería de Sistemas</p>
        </div>
        <div className="header-content">
          <div className="header-left">
            <div className="header-logo">
              <img src={logo} alt="Logo UNDC" onError={(e) => {e.target.style.display='none'}} />
            </div>
            <h1>Sistema de Horarios Académicos</h1>
          </div>
          <div className="user-section">
            <div className="user-info">
              {user?.photoURL && (
                <img 
                  src={user.photoURL} 
                  alt="Avatar" 
                  className="user-avatar"
                />
              )}
              <div className="user-details">
                <p className="user-name">{user?.displayName || 'Usuario'}</p>
                <p className="user-email">{user?.email}</p>
              </div>
            </div>
            <button onClick={handleLogoutClick} className="logout-button">
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
