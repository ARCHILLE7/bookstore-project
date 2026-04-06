function Alert({ type = "info", message, onClose }) {
  const bgColorMap = {
    success: "bg-green-100 border-green-400 text-green-700",
    error: "bg-red-100 border-red-400 text-red-700",
    warning: "bg-yellow-100 border-yellow-400 text-yellow-700",
    info: "bg-blue-100 border-blue-400 text-blue-700",
  };

  if (!message) return null;

  return (
    <div className={`border px-4 py-3 rounded ${bgColorMap[type] || bgColorMap.info}`} role="alert">
      <div className="flex justify-between items-start">
        <p>{message}</p>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-4 font-bold text-lg cursor-pointer"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}

export default Alert;
