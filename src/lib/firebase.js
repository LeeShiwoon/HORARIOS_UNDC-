/**
 * Configuración de Firebase
 * Archivo central para inicialización de Firebase
 */
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Configuración desde variables de entorno
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

// Validar configuración en desarrollo
if (import.meta.env.DEV) {
  const requiredKeys = ['apiKey', 'authDomain', 'projectId'];
  const missing = requiredKeys.filter(key => !firebaseConfig[key]);
  if (missing.length > 0) {
    console.warn('⚠️ Firebase config incompleta:', missing);
  }
}

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export default app;
