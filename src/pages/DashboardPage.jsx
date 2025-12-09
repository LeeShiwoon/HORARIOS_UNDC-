/**
 * DashboardPage - Página principal después del login
 * Información sobre el proyecto y algoritmos genéticos
 */
import PropTypes from 'prop-types';
import { Header, Footer } from '../components/layout';
import { Button, Card } from '../components/ui';

function DashboardPage({ onNavigateToSchedules }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Sección: Introducción */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              🎯 Generación Inteligente de Horarios Académicos
            </h2>
            <div className="w-24 h-1 bg-[var(--undc-gold)] mx-auto rounded-full"></div>
          </div>

          <Card className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              La generación de horarios académicos es un problema complejo que enfrenta toda institución educativa. 
              Coordinar múltiples cursos, profesores, aulas y grupos de estudiantes mientras se respetan restricciones 
              de disponibilidad, capacidad y preferencias representa un desafío de optimización combinatoria.
            </p>
            <p className="text-gray-600 mb-6">
              En la Universidad Nacional de Cañete, específicamente en la Escuela Profesional de Ingeniería de Sistemas (EPIS), 
              este problema se magnifica debido a la cantidad de variables involucradas: múltiples ciclos académicos, 
              profesores con disponibilidad limitada, aulas con capacidades diferentes y la necesidad de evitar conflictos 
              de horario tanto para docentes como para estudiantes.
            </p>

            {/* Highlights */}
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="flex gap-3 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <span className="text-2xl">⚠️</span>
                <div>
                  <h4 className="font-semibold text-gray-800">Desafío Principal</h4>
                  <p className="text-sm text-gray-600">
                    Asignar eficientemente recursos limitados (profesores y aulas) a una demanda académica compleja
                  </p>
                </div>
              </div>
              <div className="flex gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
                <span className="text-2xl">🎯</span>
                <div>
                  <h4 className="font-semibold text-gray-800">Objetivo</h4>
                  <p className="text-sm text-gray-600">
                    Generar horarios óptimos que minimicen conflictos y maximicen la calidad educativa
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Button onClick={onNavigateToSchedules} size="lg">
                📊 Ver Horarios Generados
              </Button>
            </div>
          </Card>
        </section>

        {/* Sección: Algoritmo Genético */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              🧬 Solución: Algoritmos Genéticos
            </h2>
            <div className="w-24 h-1 bg-[var(--undc-blue)] mx-auto rounded-full"></div>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {/* Qué son */}
            <Card>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                ¿Qué son los Algoritmos Genéticos?
              </h3>
              <p className="text-gray-600">
                Los Algoritmos Genéticos son técnicas de optimización inspiradas en la evolución biológica natural. 
                Utilizan conceptos como selección, cruce y mutación para evolucionar soluciones cada vez mejores 
                a problemas complejos.
              </p>
            </Card>

            {/* Por qué son eficientes */}
            <Card>
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                ¿Por qué son eficientes para este problema?
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <ReasonCard 
                  icon="🔍" 
                  title="Exploración del Espacio" 
                  description="Pueden explorar millones de combinaciones posibles de horarios de manera inteligente"
                />
                <ReasonCard 
                  icon="⚡" 
                  title="Optimización Paralela" 
                  description="Mantienen múltiples soluciones simultáneamente, aumentando las probabilidades de encontrar el óptimo"
                />
                <ReasonCard 
                  icon="🎯" 
                  title="Adaptabilidad" 
                  description="Se ajustan automáticamente a restricciones complejas y cambiantes del entorno académico"
                />
                <ReasonCard 
                  icon="📊" 
                  title="Convergencia Garantizada" 
                  description="Mejoran continuamente hasta encontrar soluciones de alta calidad en tiempo razonable"
                />
              </div>
            </Card>

            {/* Componentes del algoritmo */}
            <Card>
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Componentes Clave del Algoritmo
              </h3>
              <div className="space-y-4">
                <ComponentStep 
                  number={1} 
                  title="Población Inicial" 
                  description="Genera múltiples horarios aleatorios como punto de partida"
                />
                <ComponentStep 
                  number={2} 
                  title="Función de Aptitud (Fitness)" 
                  description="Evalúa la calidad de cada horario basándose en restricciones duras y suaves"
                />
                <ComponentStep 
                  number={3} 
                  title="Selección" 
                  description="Escoge los mejores horarios para reproducirse (torneo)"
                />
                <ComponentStep 
                  number={4} 
                  title="Cruce (Crossover)" 
                  description="Combina características de dos horarios padres para crear nuevas soluciones"
                />
                <ComponentStep 
                  number={5} 
                  title="Mutación" 
                  description="Introduce cambios aleatorios para explorar nuevas posibilidades"
                />
                <ComponentStep 
                  number={6} 
                  title="Nueva Generación" 
                  description="Repite el proceso hasta alcanzar una solución óptima"
                />
              </div>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

// Componente auxiliar para las tarjetas de razones
function ReasonCard({ icon, title, description }) {
  return (
    <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 hover:shadow-md transition-shadow">
      <span className="text-2xl block mb-2">{icon}</span>
      <h4 className="font-semibold text-gray-800 mb-1">{title}</h4>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

ReasonCard.propTypes = {
  icon: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
};

// Componente auxiliar para los pasos del algoritmo
function ComponentStep({ number, title, description }) {
  return (
    <div className="flex gap-4 items-start">
      <div className="w-8 h-8 flex-shrink-0 bg-[var(--undc-blue)] text-white rounded-full flex items-center justify-center font-bold text-sm">
        {number}
      </div>
      <div>
        <h4 className="font-semibold text-gray-800">{title}</h4>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
}

ComponentStep.propTypes = {
  number: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
};

DashboardPage.propTypes = {
  onNavigateToSchedules: PropTypes.func.isRequired,
};

export default DashboardPage;
