# HORARIOS_UNDC - Sistema de Generación de Horarios Académicos

Sistema web profesional para la visualización y gestión de horarios académicos, impulsado por algoritmos de optimización para la Escuela Profesional de Ingeniería de Sistemas (EPIS).

> 📚 **Documentación Técnica:** Consulta [ARQUITECTURA.md](./ARQUITECTURA.md) para detalles sobre patrones de diseño y estructura del código.

## 🚀 Características Principales

*   **Autenticación Segura:** Integración con Firebase Auth (Google y Correo Institucional).
*   **Arquitectura Robusta:** Diseño en capas (UI, Service, Utils, Config) siguiendo principios SOLID.
*   **Gestión Eficiente:** Comunicación optimizada con el backend de algoritmo genético.
*   **Interfaz Moderna:** UX/UI intuitiva, responsive y adaptada a la identidad institucional.
*   **Visualización Interactiva:** Renderizado dinámico de horarios por ciclos y grupos.
*   **Exportación:** Funcionalidad para descargar reportes y horarios en formato CSV.
*   **Seguridad:** Manejo centralizado de variables de entorno y protección de rutas.

## 🛠️ Stack Tecnológico

*   **Frontend:** React 19, Vite
*   **Lenguaje:** JavaScript (ES6+)
*   **Estilos:** CSS3 Modular (Variables CSS, Diseño Institucional)
*   **Backend & Cloud:** Firebase (Hosting, Auth), Google Cloud Run (API Algoritmo)
*   **Herramientas:** ESLint, Prettier

## 🏗️ Arquitectura del Sistema

El proyecto sigue una arquitectura limpia para garantizar mantenibilidad y escalabilidad:

```
src/
├── components/     # Componentes React reutilizables (Atomic Design)
├── services/       # Capa de servicio para comunicación con APIs (Service Pattern)
├── utils/          # Utilidades y helpers transversales
├── config/         # Configuración centralizada y variables de entorno
├── assets/         # Recursos estáticos (imágenes, iconos)
└── firebase/       # Inicialización y adaptadores de Firebase
```

## � Configuración e Instalación

### Requisitos
*   Node.js 18.0.0 o superior
*   NPM 9.0.0 o superior

### Pasos Iniciales

1.  **Clonar el repositorio**
    ```bash
    git clone <url-del-repositorio>
    cd horarios-epis-frontend
    ```

2.  **Instalar dependencias**
    ```bash
    npm install
    ```

3.  **Configurar Variables de Entorno**
    Crea un archivo `.env` en la raíz del proyecto basándote en `.env.example`.
    ```properties
    VITE_API_BASE_URL=https://api.tu-dominio.com
    VITE_FIREBASE_API_KEY=tu-api-key
    # ... otras variables de configuración
    ```

4.  **Ejecutar en Desarrollo**
    ```bash
    npm run dev
    ```

## 🚀 Despliegue en Producción

El proyecto está optimizado para desplegarse en **Firebase Hosting**.

1.  **Construir la aplicación**
    ```bash
    npm run build
    ```

2.  **Desplegar**
    ```bash
    firebase deploy
    ```

*Nota: Asegúrate de tener configurado `.env.production` para los entornos productivos.*

## 🔒 Seguridad y Autenticación

El sistema implementa un modelo de seguridad basado en tokens (JWT) gestionados por Firebase.
*   El acceso a recursos sensibles del backend requiere un token válido.
*   El frontend intercepta las peticiones para inyectar las credenciales automáticamente.
*   Manejo automático del ciclo de vida de la sesión (persistencia, refresh tokens).

## 👥 Equipo y Créditos

**Escuela Profesional de Ingeniería de Sistemas - UNDC**
Desarrollado como parte del proyecto de optimización de gestión académica.

---
© 2025 EPIS - UNDC. Todos los derechos reservados.