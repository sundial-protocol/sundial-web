import { useEffect, useId, useRef, useState } from "react";
import { Button } from "./button";
import { X } from "lucide-react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

// Simple Modal Component with Portal and CSS Override
export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  className = "",
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  const [mounted, setMounted] = useState(false);
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Escape closes, Tab stays inside, and focus returns to what opened it.
  useEffect(() => {
    if (!mounted || !isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]',
      );
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === panelRef.current)) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      opener?.focus();
    };
  }, [mounted, isOpen]);

  useEffect(() => {
    setMounted(true);

    if (isOpen) {
      document.body.style.overflow = "hidden";
      const style = document.createElement("style");
      style.textContent = `
        [data-radix-popper-content-wrapper] {
          z-index: 99999 !important;
        }
        [data-radix-select-content] {
          z-index: 99999 !important;
        }
      `;
      style.id = "modal-select-override";
      document.head.appendChild(style);
    } else {
      document.body.style.overflow = "unset";
      const existingStyle = document.getElementById("modal-select-override");
      if (existingStyle) {
        existingStyle.remove();
      }
    }

    return () => {
      document.body.style.overflow = "unset";
      const existingStyle = document.getElementById("modal-select-override");
      if (existingStyle) {
        existingStyle.remove();
      }
    };
  }, [isOpen]);

  if (!mounted || !isOpen) return null;

  const modalContent = (
    <div
      className="fixed inset-0 z-[9998] flex items-center justify-center bg-[hsl(222_84%_5%/0.7)] p-4 backdrop-blur-sm animate-in fade-in"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn(
          "relative z-[9999] max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border bg-card text-card-foreground shadow-2xl focus:outline-none",
          className,
        )}
      >
        <div className="flex items-center justify-between gap-4 border-b py-3 pl-6 pr-3">
          <h2 id={titleId} className="text-lg font-semibold">
            {title}
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close"
          >
            <X />
          </Button>
        </div>
        <div className="relative z-[10000] p-6">{children}</div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
