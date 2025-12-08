# 🎓 HORARIOS UNDC

Sistema de visualización de horarios académicos generados mediante Algoritmos Genéticos para la EPIS - Universidad Nacional de Cañete.

## ✨ Características

- 🔐 Autenticación con Firebase (Google + Email institucional)
- 📊 Visualización de horarios por ciclo académico
- 📥 Descarga de horarios en formato CSV
- 🎨 Interfaz moderna con Tailwind CSS
- 📱 Diseño responsive

## 🏗️ Arquitectura

```
src/
├── components/       # Componentes UI reutilizables
│   ├── ui/          # Button, Input, Card, Alert, Spinner
│   └── layout/      # Header, Footer
├── pages/           # Páginas principales
│   ├── LoginPage    # Autenticación
│   ├── DashboardPage # Información del proyecto
│   └── SchedulesPage # Visualización de horarios
├── hooks/           # Custom Hooks
│   ├── useAuth      # Lógica de autenticación
│   ├── useApi       # Llamadas HTTP con auth
│   └── useSchedules # Gestión de horarios
├── context/         # Estado global (AuthContext)
├── services/        # Comunicación con API
└── lib/             # Configuración Firebase
```

**Patrones de Diseño:**
- Custom Hooks Pattern
- Context API (Provider Pattern)
- Compound Components
- Barrel Exports

## 🛠️ Tecnologías

| Tecnología | Versión | Uso |
|------------|---------|-----|
| React | 19 | UI Library |
| Vite | 7 | Build Tool |
| Tailwind CSS | 4 | Estilos |
| Firebase | 12 | Autenticación |

## 🚀 Instalación

```bash
# Clonar e instalar
git clone <repo-url>
cd HORARIOS_UNDC
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales

# Desarrollo
npm run dev

# Build producción
npm run build
```

## 🔐 Variables de Entorno

Crea un archivo `.env` basado en `.env.example`:

```env
# API Backend
VITE_API_BASE_URL=<tu-url-backend>

# Firebase (obtener de Firebase Console)
VITE_FIREBASE_API_KEY=<api-key>
VITE_FIREBASE_AUTH_DOMAIN=<auth-domain>
VITE_FIREBASE_PROJECT_ID=<project-id>
VITE_FIREBASE_STORAGE_BUCKET=<storage-bucket>
VITE_FIREBASE_MESSAGING_SENDER_ID=<sender-id>
VITE_FIREBASE_APP_ID=<app-id>
```

## 📦 Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build para producción |
| `npm run preview` | Preview del build |
| `npm run lint` | Verificar código |

## 🌐 Despliegue

El proyecto está configurado para Netlify:

1. Conectar repositorio en Netlify
2. Configurar variables de entorno en Site Settings
3. Build command: `npm run build`
4. Publish directory: `dist`

## 👥 Equipo

Desarrollado por el equipo EPIS - Universidad Nacional de Cañete

## 📄 Licencia

Proyecto académico - UNDC © 2024
