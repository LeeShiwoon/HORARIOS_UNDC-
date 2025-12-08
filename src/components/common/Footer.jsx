import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Sobre el Proyecto</h3>
          <p>
            Sistema de generación automática de horarios académicos mediante Algoritmos Genéticos 
            desarrollado para la Escuela Profesional de Ingeniería de Sistemas.
          </p>
          <p className="footer-subtitle">
            Optimización inteligente de recursos educativos
          </p>
        </div>

        <div className="footer-section">
          <h3>Desarrolladores</h3>
          <ul className="developers-list">
            <li>👨‍💻 Equipo EPIS - UNDC</li>
            <li>📧 epis@undc.edu.pe</li>
            <li>🏛️ Universidad Nacional de Cañete</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Tecnologías</h3>
          <ul className="tech-list">
            <li>⚛️ React 18</li>
            <li>🔥 Firebase Auth</li>
            <li>🐍 Python (Algoritmo Genético)</li>
            <li>☁️ Google Cloud Run</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {currentYear} Universidad Nacional de Cañete - EPIS. Todos los derechos reservados.</p>
        <p className="footer-version">Sistema de Horarios Académicos v1.0</p>
      </div>
    </footer>
  );
}

export default Footer;
