/**
 * Footer Component - Layout principal
 * Usa Tailwind CSS
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Contenido del footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sección: Sobre el Proyecto */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">📚 Sobre el Proyecto</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Sistema de generación automática de horarios académicos mediante Algoritmos Genéticos 
              desarrollado para la Escuela Profesional de Ingeniería de Sistemas.
            </p>
            <p className="text-[var(--undc-gold)] text-sm mt-3">
              Optimización inteligente de recursos educativos
            </p>
          </div>

          {/* Sección: Desarrolladores */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">👥 Desarrolladores</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <span>👨‍💻</span> Equipo EPIS - UNDC
              </li>
              <li className="flex items-center gap-2">
                <span>📧</span> epis@undc.edu.pe
              </li>
              <li className="flex items-center gap-2">
                <span>🏛️</span> Universidad Nacional de Cañete
              </li>
            </ul>
          </div>

          {/* Sección: Tecnologías */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">🛠️ Tecnologías</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <span>⚛️</span> React 19
              </li>
              <li className="flex items-center gap-2">
                <span>🔥</span> Firebase Auth
              </li>
              <li className="flex items-center gap-2">
                <span>🐍</span> Python (Algoritmo Genético)
              </li>
              <li className="flex items-center gap-2">
                <span>☁️</span> Google Cloud Run
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="border-t border-gray-800 py-4">
        <div className="container mx-auto px-4 text-center text-sm text-gray-500">
          <p>© {currentYear} Universidad Nacional de Cañete - EPIS. Todos los derechos reservados.</p>
          <p className="text-xs mt-1 text-gray-600">Sistema de Horarios Académicos v1.0</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
