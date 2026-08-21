import React from 'react';
import { useApp } from '../../store/AppContext';
import { CheckCircle2, AlertCircle, Info, XCircle, X } from 'lucide-react';

export default function ToastContainer() {
  const { toasts, removeToast } = useApp();

  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map(toast => {
        let Icon = CheckCircle2;
        let borderClass = 'border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-white dark:bg-slate-900 shadow-lg';

        if (toast.type === 'error') {
          Icon = XCircle;
          borderClass = 'border-rose-500/30 text-rose-600 dark:text-rose-400 bg-white dark:bg-slate-900 shadow-lg';
        } else if (toast.type === 'info') {
          Icon = Info;
          borderClass = 'border-amber-500/30 text-amber-600 dark:text-amber-400 bg-white dark:bg-slate-900 shadow-lg';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border ${borderClass} shadow-xl animate-fade-in transition-all`}
          >
            <Icon className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="flex-1 text-sm">
              <div className="font-bold text-slate-900 dark:text-white leading-snug">
                {toast.title}
              </div>
              {toast.message && (
                <div className="text-slate-600 dark:text-slate-400 text-xs mt-0.5 leading-relaxed">
                  {toast.message}
                </div>
              )}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-0.5 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
