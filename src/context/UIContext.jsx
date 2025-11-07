import { createContext, useContext, useState } from "react";
import { Toaster, toast } from "react-hot-toast";

const UIContext = createContext();

export const UIProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);

  const showToast = (message, type = "success") => {
    const options = {
      duration: 2500,
      position: "top-right",
    };
    if (type === "error") toast.error(message, options);
    else if (type === "warning") toast(message, { ...options, icon: "⚠️" });
    else toast.success(message, options);
  };

  const startLoading = () => setLoading(true);
  const stopLoading = () => setLoading(false);

  return (
    <UIContext.Provider value={{ loading, startLoading, stopLoading, showToast }}>
      {/* 🔥 Toasts visibles globalmente */}
      <Toaster />
      {/* 🔹 Loader global (opcional overlay) */}
      {loading && (
        <div className="fixed inset-0 bg-white/60 flex items-center justify-center z-50">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
        </div>
      )}
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => useContext(UIContext);
