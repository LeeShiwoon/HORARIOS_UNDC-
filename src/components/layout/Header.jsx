/**
 * Header Component - Layout principal
 * Usa Tailwind CSS y el contexto de autenticación
 */
import { useState } from 'react';
import { useAuth } from '../../context';
import { Button } from '../ui';

function Header() {
  const { user, logout } = useAuth();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = async () => {
    try {
      await logout();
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
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
          {/* Overlay clickeable para cerrar */}
          <button
            type="button"
            className="absolute inset-0 w-full h-full cursor-default bg-transparent border-none"
            onClick={cancelLogout}
            aria-label="Cerrar modal"
          />
          <dialog 
            open
            className="relative bg-white rounded-xl shadow-2xl p-6 max-w-md mx-4 animate-in fade-in zoom-in duration-200"
            aria-labelledby="logout-modal-title"
          >
            <div className="text-center mb-4">
              <span className="text-4xl">⚠️</span>
              <h3 id="logout-modal-title" className="text-xl font-bold text-gray-800 mt-2">
                Confirmar Cierre de Sesión
              </h3>
            </div>
            <div className="text-center mb-6">
              <p className="text-gray-600">¿Estás seguro que deseas cerrar sesión?</p>
              <p className="text-sm text-gray-500 mt-2">Usuario: {user?.email}</p>
            </div>
            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={cancelLogout}>
                Cancelar
              </Button>
              <Button variant="danger" onClick={confirmLogout}>
                Sí, Cerrar Sesión
              </Button>
            </div>
          </dialog>
        </div>
      )}

      {/* Header Principal */}
      <header className="bg-[var(--undc-blue)] text-white shadow-lg">
        {/* Barra superior */}
        <div className="bg-[var(--undc-blue-dark)] py-2 text-center text-sm border-b border-white/10">
          <p>Universidad Nacional de Cañete - Escuela Profesional de Ingeniería de Sistemas</p>
        </div>
        
        {/* Contenido principal del header */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            {/* Logo y título */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-lg p-1 shadow-md">
                <img 
                  src="/src/assets/images/logo/logo.png" 
                  alt="Logo UNDC" 
                  className="w-full h-full object-contain"
                  onError={(e) => {e.target.style.display='none'}} 
                />
              </div>
              <h1 className="text-xl md:text-2xl font-bold">
                Sistema de Horarios Académicos
              </h1>
            </div>
            
            {/* Sección de usuario */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                {user?.photoURL && (
                  <img 
                    src={user.photoURL} 
                    alt="Avatar" 
                    className="w-10 h-10 rounded-full border-2 border-white/50"
                  />
                )}
                <div className="hidden sm:block text-right">
                  <p className="font-medium">{user?.displayName || 'Usuario'}</p>
                  <p className="text-sm text-white/70">{user?.email}</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleLogoutClick}
                className="border-white/50 text-white hover:bg-white/10"
              >
                Cerrar Sesión
              </Button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
