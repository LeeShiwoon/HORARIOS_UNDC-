# Sistema de Horarios Académicos UNDC

Sistema web para la generación y visualización de horarios académicos de la Universidad Nacional de Cañete, utilizando algoritmos genéticos.

---

## Descripción General

Esta aplicación permite a los usuarios autenticados visualizar y descargar horarios académicos generados automáticamente por un algoritmo genético que optimiza la asignación de cursos, profesores, aulas y horarios.

---

## Tecnologías Utilizadas

| Categoría | Tecnología |
|-----------|------------|
| Frontend | React 19 + Vite |
| Estilos | Tailwind CSS v4 |
| Autenticación | Firebase Auth |
| Estado Global | React Context API |

---

## Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── ui/              # Botones, inputs, cards, alertas, spinners
│   └── layout/          # Header y Footer
├── pages/               # Páginas principales
│   ├── LoginPage        # Inicio de sesión
│   ├── DashboardPage    # Información del proyecto
│   └── SchedulesPage    # Visualización de horarios
├── context/             # Estado global (AuthContext)
├── hooks/               # Hooks personalizados (useApi, useSchedules)
├── services/            # Comunicación con el backend
├── lib/                 # Configuración de Firebase
└── assets/              # Imágenes y recursos
```

---

## Flujo de la Aplicación

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Login     │ --> │  Dashboard  │ --> │  Horarios   │
│  (Firebase) │     │  (Info AG)  │     │  (Backend)  │
└─────────────┘     └─────────────┘     └─────────────┘
```

1. **Login**: El usuario se autentica con correo institucional o Google
2. **Dashboard**: Muestra información sobre el algoritmo genético
3. **Horarios**: Conecta con el backend para mostrar los horarios generados

---

## Componentes Principales

### Páginas

| Página | Función |
|--------|---------|
| `LoginPage` | Autenticación con Firebase (email/Google) |
| `DashboardPage` | Información del proyecto y algoritmo genético |
| `SchedulesPage` | Visualización y descarga de horarios |

### Componentes UI

| Componente | Uso |
|------------|-----|
| `Button` | Botones con variantes (primary, outline, danger, etc.) |
| `Input` | Campos de entrada con validación |
| `Card` | Contenedores estilizados |
| `Alert` | Mensajes de información, éxito, advertencia o error |
| `Spinner` | Indicadores de carga |

---

## Autenticación

El sistema usa Firebase Authentication con dos métodos:

- **Correo y contraseña**: Para usuarios registrados
- **Google**: Inicio rápido con cuenta de Google

El estado de autenticación se maneja globalmente con `AuthContext`.

---

## Conexión con el Backend

La aplicación se conecta a un servidor backend que ejecuta el algoritmo genético:

```
Frontend (React) <---> Backend (API REST) <---> Algoritmo Genético
```

### Endpoints Utilizados

| Endpoint | Función |
|----------|---------|
| `/health` | Verificar conexión |
| `/horarios` | Obtener todos los horarios |
| `/horarios/ciclo/:ciclo` | Horarios por ciclo |
| `/descargar/csv` | Exportar a CSV |

---

## Variables de Entorno

Crear archivo `.env` en la raíz:

```env
VITE_API_BASE_URL=http://tu-backend-url
VITE_FIREBASE_API_KEY=tu-api-key
VITE_FIREBASE_AUTH_DOMAIN=tu-dominio.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu-proyecto-id
```

---

## Comandos

```bash
npm install    # Instalar dependencias
npm run dev    # Servidor de desarrollo
npm run build  # Compilar para producción
npm run lint   # Verificar código
```

---

## Despliegue

El proyecto está configurado para desplegarse en **Netlify**:

1. Conectar repositorio a Netlify
2. Configurar variables de entorno
3. Comando de build: `npm run build`
4. Directorio de publicación: `dist`

---

## Arquitectura de Código

El proyecto sigue una arquitectura modular:

- **Separación de responsabilidades**: UI, lógica de negocio y servicios están separados
- **Componentes reutilizables**: Los componentes UI son genéricos y configurables
- **Hooks personalizados**: Encapsulan lógica compleja (API, horarios)
- **Context API**: Manejo de estado global sin librerías externas

---

## Autor

Escuela Profesional de Ingeniería de Sistemas  
Universidad Nacional de Cañete (UNDC)
