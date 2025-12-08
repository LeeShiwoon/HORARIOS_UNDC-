/**
 * LoginPage - Página de inicio de sesión
 * Usa Tailwind CSS y AuthContext
 */
import { useState } from 'react';
import { useAuth } from '../context';
import { Button, Input, Card, Alert, Spinner } from '../components/ui';
import logo from '../assets/images/logo/logo.png';

function LoginPage() {
  const { loginWithEmail, loginWithGoogle, loading: authLoading, error: authError } = useAuth();
  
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
    } catch (err) {
      console.error('Error al iniciar sesión con Google:', err);
      setError(getErrorMessage(err.code));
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
      await loginWithEmail(email, password);
    } catch (err) {
      console.error('Error al iniciar sesión:', err);
      setError(getErrorMessage(err.code));
    } finally {
      setLoading(false);
    }
  };

  const getErrorMessage = (errorCode) => {
    const errors = {
      'auth/invalid-email': 'Correo electrónico inválido',
      'auth/user-disabled': 'Esta cuenta ha sido deshabilitada',
      'auth/user-not-found': 'No existe una cuenta con este correo',
      'auth/wrong-password': 'Contraseña incorrecta',
      'auth/invalid-credential': 'Credenciales inválidas. Verifica tu correo y contraseña',
      'auth/too-many-requests': 'Demasiados intentos fallidos. Intenta más tarde',
      'auth/network-request-failed': 'Error de conexión. Verifica tu internet',
      'auth/popup-closed-by-user': 'La ventana de inicio de sesión fue cerrada',
      'auth/cancelled-popup-request': 'Solicitud de inicio de sesión cancelada',
      'auth/popup-blocked': 'La ventana emergente fue bloqueada. Permite ventanas emergentes para este sitio',
    };
    return errors[errorCode] || 'Error al iniciar sesión. Por favor, intenta de nuevo.';
  };

  const displayError = error || authError;
  const isLoading = loading || authLoading;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--undc-blue)] via-[var(--undc-blue-dark)] to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="backdrop-blur-sm bg-white/95">
          {/* Header del login */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-4 bg-[var(--undc-blue)]/10 rounded-full p-3 shadow-lg">
              <img 
                src={logo} 
                alt="Logo UNDC" 
                className="w-full h-full object-contain"
                onError={(e) => {e.target.style.display='none'}} 
              />
            </div>
            <h1 className="text-2xl font-bold text-[var(--undc-blue)]">HORARIOS UNDC</h1>
            <p className="text-gray-500 text-sm mt-1">
              Sistema de Gestión de Horarios Académicos
            </p>
          </div>

          {/* Título de sección */}
          <div className="text-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Iniciar Sesión</h2>
            <p className="text-sm text-gray-500 mt-1">Elige tu método de autenticación</p>
          </div>

          {/* Mensaje de error */}
          {displayError && (
            <Alert variant="error" className="mb-4" onClose={() => setError('')}>
              {displayError}
            </Alert>
          )}

          {/* Opciones de login */}
          {loginMethod === 'options' && (
            <div className="space-y-4">
              <Button
                variant="google"
                className="w-full"
                onClick={() => setLoginMethod('google')}
                disabled={isLoading}
              >
                <GoogleIcon />
                Continuar con Google
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-white px-4 text-gray-500">o</span>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => setLoginMethod('email')}
                disabled={isLoading}
              >
                <span className="mr-2">📧</span>
                Iniciar con Correo Institucional
              </Button>
            </div>
          )}

          {/* Login con Google */}
          {loginMethod === 'google' && (
            <div className="space-y-4">
              <Button
                variant="google"
                className="w-full"
                onClick={handleGoogleLogin}
                loading={isLoading}
              >
                <GoogleIcon />
                {isLoading ? 'Conectando...' : 'Continuar con Google'}
              </Button>

              <p className="text-xs text-center text-gray-500">
                Usa tu cuenta institucional @undc.edu.pe para iniciar sesión
              </p>

              <Button
                variant="ghost"
                className="w-full"
                onClick={() => setLoginMethod('options')}
                disabled={isLoading}
              >
                ← Volver a opciones
              </Button>
            </div>
          )}

          {/* Login con Email */}
          {loginMethod === 'email' && (
            <form onSubmit={handleEmailLogin} className="space-y-4">
              <Input
                label="Correo Institucional"
                type="email"
                placeholder="usuario@undc.edu.pe"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                required
              />

              <div className="relative">
                <Input
                  label="Contraseña"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Tu contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-9 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>

              <Button
                type="submit"
                className="w-full"
                loading={isLoading}
              >
                {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
              </Button>

              <Button
                type="button"
                variant="ghost"
                className="w-full"
                onClick={() => setLoginMethod('options')}
                disabled={isLoading}
              >
                ← Volver a opciones
              </Button>
            </form>
          )}

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <p className="text-xs text-gray-400">
              Universidad Nacional de Cañete
            </p>
            <p className="text-xs text-gray-400">
              Escuela Profesional de Ingeniería de Sistemas
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

// Componente del ícono de Google
function GoogleIcon() {
  return (
    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  );
}

export default LoginPage;
