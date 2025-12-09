import PropTypes from 'prop-types';

/**
 * Componente Spinner - Indicador de carga
 */
export function Spinner({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12',
  };

  return (
    <div 
      className={`
        ${sizes[size]} 
        border-2 border-current border-t-transparent 
        rounded-full animate-spin
        ${className}
      `}
    />
  );
}

Spinner.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg', 'xl']),
  className: PropTypes.string,
};

/**
 * Componente LoadingScreen - Pantalla de carga completa
 */
export function LoadingScreen({ message = 'Cargando...' }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <Spinner size="xl" className="text-primary-500" />
      <p className="mt-4 text-gray-600">{message}</p>
    </div>
  );
}

LoadingScreen.propTypes = {
  message: PropTypes.string,
};

export default Spinner;
