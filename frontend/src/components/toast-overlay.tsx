"use client";

import React from "react";
import { useUI, ToastType } from "@/context/ui-context";
import { AlertCircle, CheckCircle, Info, X, AlertTriangle } from "lucide-react";

export const ToastOverlay: React.FC = () => {
  const { toasts, dismissToast } = useUI();

  const getIcon = (type: ToastType["type"]) => {
    switch (type) {
      case "success": return <CheckCircle className="w-5 h-5 text-emerald-400" />;
      case "error": return <AlertCircle className="w-5 h-5 text-rose-400" />;
      case "warning": return <AlertTriangle className="w-5 h-5 text-amber-400" />;
      default: return <Info className="w-5 h-5 text-blue-400" />;
    }
  };

  const getBorderColor = (type: ToastType["type"]) => {
    switch (type) {
      case "success": return "border-emerald-500/30 shadow-emerald-500/5";
      case "error": return "border-rose-500/30 shadow-rose-500/5";
      case "warning": return "border-amber-500/30 shadow-amber-500/5";
      default: return "border-blue-500/30 shadow-blue-500/5";
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map(t => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border bg-slate-950/80 backdrop-blur-xl shadow-2xl transition-all duration-300 animate-in slide-in-from-bottom-5 fade-in duration-200 ${getBorderColor(t.type)}`}
        >
          <div className="shrink-0 mt-0.5">{getIcon(t.type)}</div>
          <div className="flex-1 text-left">
            <h5 className="text-xs font-semibold text-foreground">{t.title}</h5>
            <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">{t.description}</p>
          </div>
          <button
            onClick={() => dismissToast(t.id)}
            className="p-1 hover:bg-white/5 rounded text-muted-foreground hover:text-foreground cursor-pointer transition"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
