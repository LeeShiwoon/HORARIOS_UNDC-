# HORARIOS_UNDC - Sistema de Generación Automática de Horarios Académicos

Sistema web de visualización y gestión de horarios académicos generados mediante Algoritmos Genéticos para la Escuela Profesional de Ingeniería de Sistemas (EPIS) de la Universidad Nacional de Cañete.

> 📚 **Documentación Completa:** Consulta [ARQUITECTURA.md](./ARQUITECTURA.md) para entender los patrones de diseño, buenas prácticas y arquitectura del proyecto.

## 🚀 Características

- ✅ **Autenticación con Firebase** (Email/Password institucional)
- ✅ **Arquitectura en capas** con separación de responsabilidades
- ✅ **Variables de entorno** para configuración segura
- ✅ **Sistema de logging** profesional con niveles de severidad
- ✅ **Manejo robusto de errores** con reintentos automáticos
- ✅ **Interfaz moderna y responsive** con componentes reutilizables
- ✅ **Conexión autenticada** al Backend del Algoritmo Genético
- ✅ **Visualización en tiempo real** de horarios generados
- ✅ **Consulta por ciclos** (I al VI)
- ✅ **Descarga de horarios** en formato CSV
- ✅ **Métricas y estadísticas** del algoritmo
- ✅ **Acceso restringido** solo con correos @undc.edu.pe

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────┐
│    UI Layer (Components React)          │  ← MainPage, ScheduleViewer, Header, Footer
├─────────────────────────────────────────┤
│    Service Layer (API + Auth)           │  ← ApiService, Firebase Auth
├─────────────────────────────────────────┤
│    Utils Layer (Helpers)                │  ← Logger, HTTP Utils, Validators
├─────────────────────────────────────────┤
│    Config Layer (Environment)           │  ← Variables de entorno, Constantes
└─────────────────────────────────────────┘
```

**Patrones de Diseño Implementados:**
- 🎯 Singleton Pattern (ApiService, Logger)
- 🎯 Service Layer Pattern (Abstracción del backend)
- 🎯 Repository Pattern (Operaciones CRUD genéricas)
- 🎯 Facade Pattern (Simplificación de HTTP)
- 🎯 Strategy Pattern (Niveles de logging)

## 🛠️ Tecnologías

- **Frontend:** React 19 + Vite 7
- **Autenticación:** Firebase Authentication
- **Estilos:** CSS3 con diseño institucional
- **Backend:** Python con Algoritmo Genético (Google Cloud Run)
- **Seguridad:** Token JWT en todas las peticiones HTTP

## 📦 Instalación

### Requisitos Previos
- Node.js 18+
- npm 9+
- Cuenta de Firebase configurada

### Pasos de Instalación

```bash
# 1. Clonar el repositorio
cd HORARIOS_UNDC-

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
# Copia .env.example como .env y configura las variables con tus credenciales
cp .env.example .env
# Edita .env con tus credenciales de Firebase y URL del backend

# 4. Iniciar servidor de desarrollo
npm run dev
```

## 🔐 Configuración de Autenticación

### **IMPORTANTE: Backend Protegido**

El backend **requiere autenticación** con Firebase. Sin un usuario autenticado, recibirás:
```
❌ Error 401 Unauthorized
```

### **Cómo funciona:**

1. **Usuario inicia sesión** → Firebase genera Token JWT
2. **Token se incluye** en headers de cada petición HTTP
3. **Backend valida** el token con Firebase
4. **Si es válido** → Respuesta 200 con datos
5. **Si no es válido** → Respuesta 401 Unauthorized

### **Configuración de Variables de Entorno:**

Consulta el archivo `.env.example` para ver todas las variables requeridas:
- `VITE_API_BASE_URL` - URL de tu backend
- `VITE_FIREBASE_*` - Credenciales de Firebase

## 🔐 Configuración de Firebase

1. Crea un proyecto en [Firebase Console](https://console.firebase.google.com/)
2. Habilita **Authentication → Google** y **Email/Password** como métodos de inicio de sesión
3. Copia las credenciales al archivo `.env`

## 🌐 Conexión con el Backend

El frontend se conecta con el backend del algoritmo genético desplegado en Google Cloud Run.

### Verificar Conexión

1. Inicia sesión en la aplicación
2. Navega a "Ver Horarios Generados"
3. Expande "Estado de Conexión" para verificar la conexión con el servidor

### Endpoints Disponibles

El servicio API (`src/services/api.js`) proporciona las siguientes funciones:

```javascript
// Verificar estado del servidor
await checkConnection();

// Obtener todos los horarios
await getSchedules();

// Obtener horario por ciclo (1-6)
await getScheduleByCycle(3);

// Descargar CSV
await downloadScheduleCSV(); // Todos los horarios
await downloadScheduleCSV(3); // Solo ciclo 3

// Generar nuevos horarios
await generateSchedules(config);

// Obtener estadísticas
await getStatistics();
```

Para más detalles sobre la API, consulta `src/services/README.md`.

## 🖼️ Configuración de Imágenes

El proyecto tiene una estructura organizada para las imágenes. Sube tus imágenes a las siguientes carpetas:

### Logo de la Universidad
```
src/assets/images/logo/
  └── logo.png  (Logo de la UNDC - 500x500px, PNG transparente)
```

### Imágenes del Algoritmo Genético
```
src/assets/images/algorithm/
  ├── genetic-flow.png         (Diagrama del flujo del algoritmo)
  ├── chromosome.png           (Representación de cromosoma)
  ├── crossover.png           (Ilustración del cruce)
  ├── mutation.png            (Ilustración de mutación)
  ├── fitness.png             (Diagrama de función de aptitud)
  └── evolution.png           (Gráfica de evolución)
```

### Horarios Generados
```
src/assets/images/schedules/
  ├── schedule-ciclo-1.png    (Horario del primer ciclo)
  ├── schedule-ciclo-2.png    (Horario del segundo ciclo)
  ├── schedule-ciclo-3.png    (Horario del tercer ciclo)
  ├── schedule-ciclo-4.png    (Horario del cuarto ciclo)
  ├── schedule-ciclo-5.png    (Horario del quinto ciclo)
  ├── schedule-ciclo-6.png    (Horario del sexto ciclo)
  └── schedule-overview.png   (Vista general)
```

### Estadísticas y Gráficos
```
src/assets/images/statistics/
  ├── convergence-graph.png          (Gráfica de convergencia)
  ├── quality-metrics.png            (Métricas de calidad)
  ├── execution-time.png             (Tiempo de ejecución)
  ├── comparison.png                 (Comparación)
  ├── constraint-satisfaction.png    (Satisfacción de restricciones)
  └── resource-utilization.png       (Utilización de recursos)
```

### Diagramas del Sistema
```
src/assets/images/diagrams/
  ├── system-architecture.png    (Arquitectura del sistema)
  ├── data-flow.png             (Flujo de datos)
  ├── process-diagram.png       (Diagrama de procesos)
  ├── constraint-diagram.png    (Diagrama de restricciones)
  └── solution-space.png        (Espacio de soluciones)
```

## 🎨 Colores Institucionales

El diseño utiliza los colores oficiales de la UNDC:

- **Azul Principal:** `#003087`
- **Verde Institucional:** `#228b22`
- **Rojo (Acciones):** `#dc143c`
- **Dorado (Detalles):** `#d4af37`
- **Blanco:** Fondos y contenedores

## 📋 Scripts Disponibles

## 👥 Desarrolladores

**Equipo de Desarrollo EPIS - UNDC**
- Universidad Nacional de Cañete
- Escuela Profesional de Ingeniería de Sistemas


© 2024 Universidad Nacional de Cañete - EPIS. Todos los derechos reservados.

---

**Sistema de Horarios Académicos v1.0** - Generación inteligente mediante Algoritmos Genéticos

Añadido