"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { EnquiryForm } from "./EnquiryForm";

interface EnquiryModalProps {
  open: boolean;
  onClose: () => void;
  defaultCategory?: string;
  defaultGrade?: string;
}

export function EnquiryModal({
  open,
  onClose,
  defaultCategory = "",
  defaultGrade = "",
}: EnquiryModalProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071B35]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? undefined
                : { opacity: 0, y: 10, scale: 0.98 }
            }
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border-t-4 border-[#D9A52E] bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#AEB8C4]/30 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#D9A52E]">
                  Shree Steels Quotation Desk
                </span>
                <h2
                  id="enquiry-modal-title"
                  className="mt-1 font-heading text-2xl font-extrabold text-[#071B35]"
                >
                  Request Product Enquiry
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-9 w-9 items-center justify-center border border-[#AEB8C4]/40 text-[#071B35] transition-colors hover:bg-[#F5F7FA]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <EnquiryForm
              key={`${defaultCategory}-${defaultGrade}`}
              mode="product"
              defaultCategory={defaultCategory}
              defaultGrade={defaultGrade}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
