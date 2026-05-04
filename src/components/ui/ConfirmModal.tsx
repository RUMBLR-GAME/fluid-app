"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: string;
  confirmLabel: string;
  cancelLabel?: string;
  destructive?: boolean;
  icon?: React.ReactNode;
}

export function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  destructive = false,
  icon,
}: ConfirmModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
          />

          {/* Sheet */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-[393px] rounded-t-3xl border-t border-white/[0.08] bg-black p-8"
          >
            {/* Drag handle */}
            <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-white/15" />

            {icon && (
              <div className="mb-4 flex justify-center">{icon}</div>
            )}

            <h2 className="text-center text-[22px] font-bold tracking-head text-white">
              {title}
            </h2>
            {description && (
              <p className="mt-2 text-center text-sm leading-relaxed text-white/65">
                {description}
              </p>
            )}

            <div className="mt-8 space-y-2">
              <button
                onClick={() => {
                  onConfirm();
                  onClose();
                }}
                className={cn(
                  "h-[56px] w-full rounded-full font-semibold transition-all active:scale-[0.98]",
                  destructive
                    ? "bg-red-500/15 text-red-400 ring-1 ring-red-500/30"
                    : "bg-mint text-mint-ink"
                )}
              >
                {confirmLabel}
              </button>
              <button
                onClick={onClose}
                className="h-[56px] w-full rounded-full font-semibold text-white/70 hover:text-white"
              >
                {cancelLabel}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
