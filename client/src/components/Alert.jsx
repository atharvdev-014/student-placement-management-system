const Alert = ({ type = 'info', message, onClose }) => {
  if (!message) return null;
  const styles = {
    info: 'bg-blue-50 text-blue-800 border-blue-200',
    success: 'bg-green-50 text-green-800 border-green-200',
    error: 'bg-red-50 text-red-800 border-red-200',
    warning: 'bg-yellow-50 text-yellow-800 border-yellow-200',
  };
  return (
    <div className={`${styles[type]} border rounded-md p-3 text-sm mb-4 flex justify-between items-start`}>
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} className="ml-2 text-lg leading-none">
          ×
        </button>
      )}
    </div>
  );
};

export default Alert;
