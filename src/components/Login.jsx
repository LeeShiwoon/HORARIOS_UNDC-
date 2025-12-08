import { useState } from 'react';
import { loginUser } from '../firebase/auth';
import logo from '../assets/images/logo/logo.png';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    
    // Validaciones
    if (!email.trim()) {
      setError('Por favor ingresa tu correo electrónico');
      return;
    }

    if (!password.trim()) {
      setError('Por favor ingresa tu contraseña');
      return;
    }

    // Validar formato de correo UNDC
    if (!email.endsWith('@undc.edu.pe')) {
      setError('Debes usar tu correo institucional (@undc.edu.pe)');
      return;
    }

    try {
      setError('');
      setLoading(true);
      await loginUser(email, password);
      // El componente App.jsx manejará la redirección automáticamente
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      setError(getErrorMessage(error.code));
    } finally {
      setLoading(false);
    }
  };

  const getErrorMessage = (errorCode) => {
    switch (errorCode) {
      case 'auth/invalid-email':
        return 'Correo electrónico inválido';
      case 'auth/user-disabled':
        return 'Esta cuenta ha sido deshabilitada';
      case 'auth/user-not-found':
        return 'No existe una cuenta con este correo';
      case 'auth/wrong-password':
        return 'Contraseña incorrecta';
      case 'auth/invalid-credential':
        return 'Credenciales inválidas. Verifica tu correo y contraseña';
      case 'auth/too-many-requests':
        return 'Demasiados intentos fallidos. Intenta más tarde';
      case 'auth/network-request-failed':
        return 'Error de conexión. Verifica tu internet';
      default:
        return 'Error al iniciar sesión. Por favor, intenta de nuevo.';
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">
            <img src={logo} alt="Logo UNDC" onError={(e) => {e.target.style.display='none'}} />
          </div>
          <h1>HORARIOS UNDC</h1>
          <p>Sistema de Gestión de Horarios Académicos</p>
        </div>

        <div className="login-content">
          <h2>Iniciar Sesión</h2>
          <p className="login-subtitle">Accede con tu correo institucional</p>

          {error && (
            <div className="error-message">
              <span>⚠️</span>
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label htmlFor="email">
                <span className="label-icon">📧</span>
                Correo Institucional
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ejemplo@undc.edu.pe"
                className="form-input"
                autoComplete="email"
                disabled={loading}
              />
              <small className="form-hint">Usa tu correo @undc.edu.pe</small>
            </div>

            <div className="form-group">
              <label htmlFor="password">
                <span className="label-icon">🔒</span>
                Contraseña
              </label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ingresa tu contraseña"
                  className="form-input"
                  autoComplete="current-password"
                  disabled={loading}
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={loading}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="login-button"
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Iniciando sesión...
                </>
              ) : (
                <>
                  <span>🔐</span>
                  Iniciar Sesión
                </>
              )}
            </button>
          </form>

          <div className="login-info">
            <div className="info-card">
              <span className="info-icon">ℹ️</span>
              <div className="info-text">
                <strong>¿No tienes acceso?</strong>
                <p>Contacta al administrador del sistema para obtener tus credenciales.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="login-footer">
          <p>© 2025 HORARIOS UNDC - EPIS. Todos los derechos reservados.</p>
          <p className="footer-note">Sistema de Generación de Horarios con Algoritmo Genético</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
