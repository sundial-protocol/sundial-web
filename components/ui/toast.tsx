"use client";

import { useState, createContext, useContext, ReactNode } from "react";
import { CheckCircle, AlertTriangle, X, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ToastType = "success" | "error" | "info" | "warning";

interface Toast {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
}

interface ToastContextType {
  addToast: (toast: Omit<Toast, "id">) => void;
  removeToast: (id: string) => void;
}

const TOAST_STYLES = {
  success: {
    Icon: CheckCircle,
    tone: "text-green-700 dark:text-green-400",
    edge: "border-l-green-600",
  },
  error: {
    Icon: AlertTriangle,
    tone: "text-red-700 dark:text-red-400",
    edge: "border-l-red-600",
  },
  warning: {
    Icon: AlertTriangle,
    tone: "text-primary",
    edge: "border-l-primary",
  },
  info: {
    Icon: Info,
    tone: "text-blue-700 dark:text-blue-400",
    edge: "border-l-blue-600",
  },
} as const;

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (toast: Omit<Toast, "id">) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newToast = { ...toast, id };

    setToasts((prev) => [...prev, newToast]);

    // Auto remove after duration (default 5 seconds)
    setTimeout(() => {
      removeToast(id);
    }, toast.duration || 5000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </ToastContext.Provider>
  );
}

function ToastContainer({
  toasts,
  onRemove,
}: {
  toasts: Toast[];
  onRemove: (id: string) => void;
}) {
  // Always mounted, so screen readers announce toasts as they are added.
  return (
    <div
      role="status"
      className="pointer-events-none fixed right-4 top-28 z-[60] w-[calc(100%-2rem)] max-w-sm space-y-2 [&>*]:pointer-events-auto"
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
}

function ToastItem({
  toast,
  onRemove,
}: {
  toast: Toast;
  onRemove: (id: string) => void;
}) {
  const { Icon, tone, edge } = TOAST_STYLES[toast.type];

  return (
    <div
      className={cn(
        "rounded-lg border border-l-4 bg-popover p-4 text-popover-foreground shadow-lg animate-in slide-in-from-right",
        edge,
      )}
    >
      <div className="flex items-start gap-3">
        <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", tone)} aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="font-medium">{toast.title}</p>
          {toast.message && (
            <p className="mt-1 text-sm text-muted-foreground">
              {toast.message}
            </p>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onRemove(toast.id)}
          className="-mr-2 -mt-2 h-9 w-9"
          aria-label="Dismiss"
        >
          <X />
        </Button>
      </div>
    </div>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
