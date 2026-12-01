"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { DmIcon } from "./ui/icons";
import { ContactForm } from "./ContactForm";

interface ContactPanelProps {
  isOpen: boolean;
  onClose: () => void;
  service?: string;
}

export const ContactPanel = ({ isOpen, onClose, service }: ContactPanelProps) => {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.classList.toggle("dm-sheet-open", isOpen);
    if (isOpen) {
      // Prevent body scroll when panel is open
      document.body.style.overflow = "hidden";
      
      // Focus the first input when panel opens
      const firstInput = panelRef.current?.querySelector("input, textarea, select") as HTMLElement;
      if (firstInput) {
        setTimeout(() => firstInput.focus(), 100);
      }
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      document.body.classList.remove("dm-sheet-open");
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <>
      <div className="dm-sheet-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        className="dm-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-form-title"
      >
        <div className="dm-sheet__handle" aria-hidden="true" />
        <button
          type="button"
          className="dm-icon-btn dm-sheet__close"
          onClick={onClose}
          aria-label="Cerrar formulario de contacto"
        >
          <DmIcon name="close" />
        </button>
        <ContactForm service={service} onClose={onClose} />
      </div>
    </>,
    document.body,
  );
};
