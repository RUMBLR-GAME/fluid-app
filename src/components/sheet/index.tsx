"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/actions";

interface SheetProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export function Sheet({ open, onClose, children }: SheetProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "fixed inset-x-0 bottom-0 z-50 mx-auto max-w-[393px]",
              "rounded-t-sheet border-t border-white/[0.06]",
              "bg-[#0a0a0a]"
            )}
          >
            <div className="mx-auto mt-3 mb-4 h-1 w-10 rounded-full bg-white/15" />
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

interface ConfirmSheetProps {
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

export function ConfirmSheet({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  destructive = false,
  icon,
}: ConfirmSheetProps) {
  return (
    <Sheet open={open} onClose={onClose}>
      <div className="px-6 pb-8 pt-2">
        {icon && <div className="mb-5 flex justify-center">{icon}</div>}

        <h2 className="t-h3 text-center text-white">{title}</h2>
        {description && (
          <p className="mt-2 text-center t-sm text-white/65 leading-relaxed">
            {description}
          </p>
        )}

        <div className="mt-7 space-y-2">
          <Button
            variant={destructive ? "danger" : "primary"}
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmLabel}
          </Button>
          <Button variant="ghost" onClick={onClose}>
            {cancelLabel}
          </Button>
        </div>
      </div>
    </Sheet>
  );
}
