import { useState } from 'react';
import { loginUser, loginWithGoogle } from '../firebase/auth';
import logo from '../assets/images/logo/logo.png';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState('options'); // 'options', 'email', 'google'

  const handleGoogleLogin = async () => {
    try {
      setError('');
      setLoading(true);
      await loginWithGoogle();
    } catch (error) {
      console.error('Error al iniciar sesión con Google:', error);
      setError(getErrorMessage(error.code));
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLogin = async (e) => {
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
      case 'auth/popup-closed-by-user':
        return 'La ventana de inicio de sesión fue cerrada';
      case 'auth/cancelled-popup-request':
        return 'Solicitud de inicio de sesión cancelada';
      case 'auth/popup-blocked':
        return 'La ventana emergente fue bloqueada. Permite ventanas emergentes para este sitio';
      case 'auth/operation-not-allowed':
        return 'El acceso no está autorizado para esta cuenta. Contacta al administrador.';
      default:
        return 'Error al iniciar sesión. Por favor, intenta de nuevo.';
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">
            <img src={logo} alt="Logo UNDC" onError={(e) => { e.target.style.display = 'none' }} />
          </div>
          <h1>HORARIOS UNDC</h1>
          <p>Sistema de Gestión de Horarios Académicos</p>
        </div>

        <div className="login-content">
          <h2>Iniciar Sesión</h2>
          <p className="login-subtitle">Elige tu método de autenticación</p>

          {error && (
            <div className="error-message">
              <span>⚠️</span>
              <p>{error}</p>
            </div>
          )}

          {loginMethod === 'options' && (
            <div className="login-options">
              <button
                onClick={() => setLoginMethod('google')}
                className="option-button google-option"
                disabled={loading}
              >
                <svg className="google-icon" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Continuar con Google
              </button>

              <div className="divider">
                <span>o</span>
              </div>

              <button
                onClick={() => setLoginMethod('email')}
                className="option-button email-option"
                disabled={loading}
              >
                <span className="icon">📧</span>
                Iniciar con Correo Institucional
              </button>
            </div>
          )}

          {loginMethod === 'google' && (
            <div className="login-method">
              <button
                onClick={handleGoogleLogin}
                disabled={loading}
                className="google-button"
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Conectando con Google...
                  </>
                ) : (
                  <>
                    <svg className="google-icon" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Continuar con Google
                  </>
                )}
              </button>

              <button
                onClick={() => setLoginMethod('options')}
                className="back-button"
                disabled={loading}
              >
                ← Volver
              </button>
            </div>
          )}

          {loginMethod === 'email' && (
            <div className="login-method">
              <form onSubmit={handleEmailLogin} className="login-form">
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

              <button
                onClick={() => setLoginMethod('options')}
                className="back-button"
                disabled={loading}
              >
                ← Volver
              </button>
            </div>
          )}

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
