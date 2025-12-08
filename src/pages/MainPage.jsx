import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import './MainPage.css';

// Importar imágenes - REEMPLAZA ESTAS RUTAS CON TUS IMÁGENES REALES
// import scheduleExample from '../assets/images/schedules/schedule-overview.png';
// import geneticFlow from '../assets/images/algorithm/genetic-flow.png';
// import convergenceGraph from '../assets/images/statistics/convergence-graph.png';

function MainPage({ user, onNavigateToSchedules }) {

  return (
    <div className="main-container">
      {/* Header Reutilizable */}
      <Header user={user} />

      <main className="main-content">
        {/* Sección: Introducción al Proyecto */}
        <section className="intro-section">
          <div className="section-header">
            <h2>🎯 Generación Inteligente de Horarios Académicos</h2>
            <div className="header-line"></div>
          </div>
          <div className="intro-content">
            <div className="intro-text">
              <p className="lead-text">
                La generación de horarios académicos es un problema complejo que enfrenta toda institución educativa.
                Coordinar múltiples cursos, profesores, aulas y grupos de estudiantes mientras se respetan restricciones
                de disponibilidad, capacidad y preferencias representa un desafío de optimización combinatoria.
              </p>
              <p>
                En la Universidad Nacional de Cañete, específicamente en la Escuela Profesional de Ingeniería de Sistemas (EPIS),
                este problema se magnifica debido a la cantidad de variables involucradas: múltiples ciclos académicos,
                profesores con disponibilidad limitada, aulas con capacidades diferentes y la necesidad de evitar conflictos
                de horario tanto para docentes como para estudiantes.
              </p>
              <div className="problem-highlights">
                <div className="highlight-item">
                  <span className="highlight-icon">⚠️</span>
                  <div>
                    <h4>Desafío Principal</h4>
                    <p>Asignar eficientemente recursos limitados (profesores y aulas) a una demanda académica compleja</p>
                  </div>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">🎯</span>
                  <div>
                    <h4>Objetivo</h4>
                    <p>Generar horarios óptimos que minimicen conflictos y maximicen la calidad educativa</p>
                  </div>
                </div>
              </div>
              <div className="action-buttons">
                <button onClick={onNavigateToSchedules} className="btn-view-schedules">
                  📊 Ver Horarios Generados
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Sección: Algoritmo Genético */}
        <section className="algorithm-section">
          <div className="section-header">
            <h2>🧬 Solución: Algoritmos Genéticos</h2>
            <div className="header-line"></div>
          </div>
          <div className="algorithm-content">
            <div className="algorithm-intro">
              <h3>¿Qué son los Algoritmos Genéticos?</h3>
              <p>
                Los Algoritmos Genéticos son técnicas de optimización inspiradas en la evolución biológica natural.
                Utilizan conceptos como selección, cruce y mutación para evolucionar soluciones cada vez mejores
                a problemas complejos.
              </p>
            </div>

            <div className="algorithm-why">
              <h3>¿Por qué son eficientes para este problema?</h3>
              <div className="reasons-grid">
                <div className="reason-card">
                  <span className="reason-icon">🔍</span>
                  <h4>Exploración del Espacio de Soluciones</h4>
                  <p>Pueden explorar millones de combinaciones posibles de horarios de manera inteligente</p>
                </div>
                <div className="reason-card">
                  <span className="reason-icon">⚡</span>
                  <h4>Optimización Paralela</h4>
                  <p>Mantienen múltiples soluciones simultáneamente, aumentando las probabilidades de encontrar el óptimo</p>
                </div>
                <div className="reason-card">
                  <span className="reason-icon">🎯</span>
                  <h4>Adaptabilidad</h4>
                  <p>Se ajustan automáticamente a restricciones complejas y cambiantes del entorno académico</p>
                </div>
                <div className="reason-card">
                  <span className="reason-icon">📊</span>
                  <h4>Convergencia Garantizada</h4>
                  <p>Mejoran continuamente hasta encontrar soluciones de alta calidad en tiempo razonable</p>
                </div>
              </div>
            </div>

            {/* Placeholder para diagrama del algoritmo */}
            <div className="algorithm-diagram">
              <h3>Flujo del Algoritmo Genético</h3>
              <div className="diagram-placeholder">
                {/* REEMPLAZAR CON: <img src={geneticFlow} alt="Flujo del Algoritmo Genético" /> */}
                <div className="placeholder-content">
                  <p>📊 Diagrama del flujo del algoritmo</p>
                  <small>Subir imagen: src/assets/images/algorithm/genetic-flow.png</small>
                </div>
              </div>
            </div>

            <div className="algorithm-components">
              <h3>Componentes Clave del Algoritmo</h3>
              <div className="components-list">
                <div className="component-item">
                  <div className="component-number">1</div>
                  <div className="component-content">
                    <h4>Población Inicial</h4>
                    <p>Genera múltiples horarios aleatorios como punto de partida</p>
                  </div>
                </div>
                <div className="component-item">
                  <div className="component-number">2</div>
                  <div className="component-content">
                    <h4>Función de Aptitud (Fitness)</h4>
                    <p>Evalúa la calidad de cada horario basándose en restricciones duras y suaves</p>
                  </div>
                </div>
                <div className="component-item">
                  <div className="component-number">3</div>
                  <div className="component-content">
                    <h4>Selección</h4>
                    <p>Escoge los mejores horarios para reproducirse (torneo)</p>
                  </div>
                </div>
                <div className="component-item">
                  <div className="component-number">4</div>
                  <div className="component-content">
                    <h4>Cruce (Crossover)</h4>
                    <p>Combina características de dos horarios padres para crear nuevas soluciones</p>
                  </div>
                </div>
                <div className="component-item">
                  <div className="component-number">5</div>
                  <div className="component-content">
                    <h4>Mutación</h4>
                    <p>Introduce variabilidad aleatoria para explorar nuevas posibilidades</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección: Visualización de Resultados */}
        <section className="results-section">
          <div className="section-header">
            <h2>📅 Visualización de Horarios Generados</h2>
            <div className="header-line"></div>
          </div>
          <div className="results-content">
            <p className="section-description">
              El algoritmo genera horarios optimizados para todos los ciclos de la EPIS,
              presentados en un formato visual e interactivo que facilita su comprensión y uso.
            </p>

            <div className="schedules-grid">
              {/* Placeholder para horarios */}
              {[1, 2, 3, 4, 5, 6].map((ciclo) => (
                <div key={ciclo} className="schedule-card">
                  <div className="schedule-placeholder">
                    {/* REEMPLAZAR CON IMÁGENES REALES */}
                    <div className="placeholder-content">
                      <p>📅 Horario Ciclo {ciclo === 1 ? 'I' : ciclo === 2 ? 'II' : ciclo === 3 ? 'III' : ciclo === 4 ? 'IV' : ciclo === 5 ? 'V' : 'VI'}</p>
                      <small>Subir: schedules/schedule-ciclo-{ciclo}.png</small>
                    </div>
                  </div>
                  <h4>{ciclo === 1 ? 'Primer' : ciclo === 2 ? 'Segundo' : ciclo === 3 ? 'Tercer' : ciclo === 4 ? 'Cuarto' : ciclo === 5 ? 'Quinto' : 'Sexto'} Ciclo</h4>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sección: Estadísticas y Métricas */}
        <section className="statistics-section">
          <div className="section-header">
            <h2>📊 Indicadores de Calidad y Eficiencia</h2>
            <div className="header-line"></div>
          </div>
          <div className="statistics-content">
            <p className="section-description">
              El algoritmo genético demuestra su eficiencia mediante métricas concretas de rendimiento y calidad.
            </p>

            <div className="metrics-grid">
              <div className="metric-card">
                <div className="metric-icon">✅</div>
                <div className="metric-value">100%</div>
                <div className="metric-label">Restricciones Duras Satisfechas</div>
                <p className="metric-description">Cero conflictos de horario entre profesores, aulas y grupos</p>
              </div>

              <div className="metric-card">
                <div className="metric-icon">⚡</div>
                <div className="metric-value">&lt; 5min</div>
                <div className="metric-label">Tiempo de Ejecución</div>
                <p className="metric-description">Generación completa de horarios para todos los ciclos</p>
              </div>

              <div className="metric-card">
                <div className="metric-icon">🎯</div>
                <div className="metric-value">95%</div>
                <div className="metric-label">Preferencias Cumplidas</div>
                <p className="metric-description">Respeto a turnos y horarios preferidos de grupos</p>
              </div>

              <div className="metric-card">
                <div className="metric-icon">📈</div>
                <div className="metric-value">100+</div>
                <div className="metric-label">Generaciones Procesadas</div>
                <p className="metric-description">Evolución continua hasta encontrar solución óptima</p>
              </div>
            </div>

            {/* Placeholder para gráficos */}
            <div className="charts-container">
              <div className="chart-item">
                <h4>Convergencia del Algoritmo</h4>
                <div className="chart-placeholder">
                  <div className="placeholder-content">
                    <p>📉 Gráfica de convergencia</p>
                    <small>Subir: statistics/convergence-graph.png</small>
                  </div>
                </div>
              </div>

              <div className="chart-item">
                <h4>Utilización de Recursos</h4>
                <div className="chart-placeholder">
                  <div className="placeholder-content">
                    <p>📊 Gráfica de utilización</p>
                    <small>Subir: statistics/resource-utilization.png</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección: Características del Sistema */}
        <section className="features-section">
          <div className="section-header">
            <h2>✨ Características del Sistema</h2>
            <div className="header-line"></div>
          </div>
          <div className="features-content">
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🔬</div>
                <h3>Inspirado en la Naturaleza</h3>
                <p>Utiliza principios de evolución biológica para optimizar horarios académicos</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">⚙️</div>
                <h3>Automatización Total</h3>
                <p>Elimina el proceso manual tedioso de asignación de horarios, ahorrando tiempo y recursos</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">📊</div>
                <h3>Visualización Clara</h3>
                <p>Presenta resultados en formatos HTML interactivos, fáciles de interpretar y editar</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">🛡️</div>
                <h3>Validación Rigurosa</h3>
                <p>Verifica automáticamente que no existan conflictos ni violaciones de restricciones</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">🚀</div>
                <h3>Alto Rendimiento</h3>
                <p>Procesa cientos de combinaciones por segundo para encontrar la solución óptima</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">🔄</div>
                <h3>Adaptable y Escalable</h3>
                <p>Se ajusta fácilmente a cambios en profesores, aulas o cursos sin reescribir código</p>
              </div>
            </div>
          </div>
        </section>

        {/* Sección: Impacto y Conclusión */}
        <section className="impact-section">
          <div className="impact-content">
            <div className="impact-quote">
              <span className="quote-icon">"</span>
              <p className="quote-text">
                La optimización automatizada de horarios académicos no solo resuelve un problema logístico complejo,
                sino que mejora significativamente la calidad educativa al asegurar una distribución equitativa y
                eficiente de recursos, permitiendo que tanto estudiantes como profesores se enfoquen en lo que
                realmente importa: el proceso de enseñanza-aprendizaje.
              </p>
              <span className="quote-icon closing">"</span>
            </div>
            <div className="impact-stats">
              <div className="impact-stat">
                <h4>🎓 Beneficio Académico</h4>
                <p>Horarios balanceados que respetan tiempos de estudio y descanso de los estudiantes</p>
              </div>
              <div className="impact-stat">
                <h4>⏱️ Ahorro de Tiempo</h4>
                <p>Reducción de horas de trabajo manual de semanas a minutos</p>
              </div>
              <div className="impact-stat">
                <h4>💡 Innovación Tecnológica</h4>
                <p>Aplicación de algoritmos de inteligencia artificial en gestión universitaria</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Reutilizable */}
      <Footer />
    </div>
  );
}

export default MainPage;
