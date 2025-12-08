/**
 * ===== SCRIPT DE VERIFICACIÓN DE VARIABLES DE ENTORNO =====
 * 
 * Verifica que todas las variables de entorno requeridas estén configuradas
 * antes de construir la aplicación.
 * 
 * Uso:
 * - Se ejecuta automáticamente antes de `npm run build`
 * - Falla el build si faltan variables críticas
 */

const requiredVars = [
  'VITE_API_BASE_URL',
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_STORAGE_BUCKET',
  'VITE_FIREBASE_MESSAGING_SENDER_ID',
  'VITE_FIREBASE_APP_ID',
];

const optionalVars = [
  'VITE_FIREBASE_MEASUREMENT_ID',
  'VITE_APP_ENV',
  'VITE_ENABLE_DEBUG_LOGS',
  'VITE_API_TIMEOUT',
  'VITE_API_MAX_RETRIES',
  'VITE_APP_NAME',
  'VITE_APP_VERSION',
];

console.log('\n🔍 Verificando variables de entorno...\n');

const missing = [];
const found = [];

// Verificar variables requeridas
requiredVars.forEach(varName => {
  if (!process.env[varName]) {
    missing.push(varName);
  } else {
    found.push(varName);
  }
});

// Mostrar resultados
if (found.length > 0) {
  console.log('✅ Variables encontradas:');
  found.forEach(varName => {
    const value = process.env[varName];
    const displayValue = value.length > 30 
      ? value.substring(0, 30) + '...' 
      : value;
    console.log(`   ✓ ${varName}=${displayValue}`);
  });
  console.log('');
}

// Verificar variables opcionales
const foundOptional = [];
optionalVars.forEach(varName => {
  if (process.env[varName]) {
    foundOptional.push(varName);
  }
});

if (foundOptional.length > 0) {
  console.log('ℹ️  Variables opcionales encontradas:');
  foundOptional.forEach(varName => {
    console.log(`   • ${varName}=${process.env[varName]}`);
  });
  console.log('');
}

// Reportar faltantes
if (missing.length > 0) {
  console.error('❌ Variables de entorno REQUERIDAS faltantes:\n');
  missing.forEach(varName => {
    console.error(`   ✗ ${varName}`);
  });
  console.error('\n📋 Soluciones:\n');
  console.error('   1. Desarrollo local:');
  console.error('      - Copia .env.example como .env');
  console.error('      - Completa las variables con tus credenciales\n');
  console.error('   2. Netlify deployment:');
  console.error('      - Ve a: Site settings → Environment variables');
  console.error('      - Agrega cada variable manualmente');
  console.error('      - Trigger: Clear cache and deploy site\n');
  console.error('   3. Vercel deployment:');
  console.error('      - Ve a: Settings → Environment Variables');
  console.error('      - Agrega cada variable\n');
  
  process.exit(1);
}

console.log('✅ Todas las variables de entorno requeridas están configuradas\n');
console.log('🚀 Procediendo con el build...\n');
