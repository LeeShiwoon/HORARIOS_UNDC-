/**
 * ===== CONFIGURACIÓN DE FIREBASE =====
 * 
 * Inicializa Firebase usando variables de entorno
 * Patrón: Singleton Pattern
 */

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { FIREBASE_CONFIG } from '../config/environment.js';
import { logger } from '../utils/logger.js';

logger.info('🔥 Inicializando Firebase...');
logger.debug('Configuración de Firebase:', {
  projectId: FIREBASE_CONFIG.projectId,
  authDomain: FIREBASE_CONFIG.authDomain,
});

// Initialize Firebase
const app = initializeApp(FIREBASE_CONFIG);
const analytics = getAnalytics(app);
export const auth = getAuth(app);

logger.success('✅ Firebase inicializado correctamente');

export default app;
