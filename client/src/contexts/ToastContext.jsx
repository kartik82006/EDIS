import { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext();

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'error', duration = 3000) => {
    const id = Date.now();
    const toast = { id, message, type, isExiting: false };
    
    setToasts(prev => [...prev, toast]);

    setTimeout(() => {
      setToasts(prev => 
        prev.map(t => t.id === id ? { ...t, isExiting: true } : t)
      );
      
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, 200);
    }, duration);

    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => 
      prev.map(t => t.id === id ? { ...t, isExiting: true } : t)
    );
    
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 200);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}
      
      {/* Toast Container - Monkeytype Style */}
      <div className="fixed top-0 left-0 right-0 z-[9999] pointer-events-none">
        <div className="flex flex-col items-center pt-6 gap-3">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`${toast.isExiting ? 'toast-exit' : 'toast-enter'} pointer-events-auto`}
            >
              <div className={`
                px-6 py-4 rounded-xl shadow-2xl backdrop-blur-xl border flex items-center gap-3 min-w-[320px] max-w-[500px]
                ${toast.type === 'error' 
                  ? 'bg-[#010101]/95 border-red-500/30 shadow-red-500/10' 
                  : toast.type === 'success'
                  ? 'bg-[#010101]/95 border-[#F3B208]/30 shadow-[#F3B208]/10'
                  : 'bg-[#010101]/95 border-[#C5B3ED]/30 shadow-[#C5B3ED]/10'
                }
              `}>
                <span className="text-2xl flex-shrink-0">
                  {toast.type === 'error' ? '⚠️' : toast.type === 'success' ? '✅' : 'ℹ️'}
                </span>
                <p className="text-white font-medium text-sm leading-relaxed flex-1">
                  {toast.message}
                </p>
                <button
                  onClick={() => removeToast(toast.id)}
                  className="text-zinc-400 hover:text-white transition-colors text-xl flex-shrink-0 ml-2"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ToastContext.Provider>
  );
};
