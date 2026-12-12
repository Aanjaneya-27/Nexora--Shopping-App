import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center justify-between gap-3 bg-[#191B23] text-white px-4 py-3 rounded shadow-lg border border-white/10 transition-all duration-200"
        >
          <div className="flex items-center gap-2.5 text-body-md">
            {toast.type === 'info' ? (
              <Info className="w-4 h-4 text-warm-yellow shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#4CAF50] shrink-0" />
            )}
            <span className="font-medium leading-snug">{toast.message}</span>
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-white/70 hover:text-white shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
