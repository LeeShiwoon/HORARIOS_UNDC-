import PropTypes from 'prop-types';

/**
 * Componente Alert - Mensajes de alerta
 * Variantes: info, success, warning, error
 */
export function Alert({ 
  children, 
  variant = 'info', 
  className = '',
  onClose,
}) {
  const variants = {
    info: {
      container: 'bg-blue-50 border-blue-200 text-blue-800',
      icon: 'ℹ️',
    },
    success: {
      container: 'bg-green-50 border-green-200 text-green-800',
      icon: '✅',
    },
    warning: {
      container: 'bg-yellow-50 border-yellow-200 text-yellow-800',
      icon: '⚠️',
    },
    error: {
      container: 'bg-red-50 border-red-200 text-red-800',
      icon: '❌',
    },
  };

  const { container, icon } = variants[variant];

  return (
    <div 
      className={`
        flex items-start gap-3 p-4 rounded-lg border
        ${container} ${className}
      `}
      role="alert"
    >
      <span className="flex-shrink-0 text-lg">{icon}</span>
      <div className="flex-1">{children}</div>
      {onClose && (
        <button 
          onClick={onClose}
          className="flex-shrink-0 text-current opacity-50 hover:opacity-100 transition-opacity"
        >
          ✕
        </button>
      )}
    </div>
  );
}

Alert.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['info', 'success', 'warning', 'error']),
  className: PropTypes.string,
  onClose: PropTypes.func,
};

export default Alert;
