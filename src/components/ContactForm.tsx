"use client";

import { useState, useEffect } from "react";
import { DmIcon } from "./ui/icons";
import { useLanguage } from "@/components/LanguageProvider";
import { person } from "@/resources";

interface ContactFormProps {
  service?: string;
  onClose: () => void;
}

const translations = {
  es: {
    title: "Contactar con Darío",
    subtitle: "Completa el formulario y te responderemos en breve",
    name: "Nombre completo",
    namePlaceholder: "Tu nombre",
    email: "Email",
    emailPlaceholder: "tu@email.com",
    service: "Servicio de interés",
    servicePlaceholder: "Selecciona un servicio",
    message: "Mensaje",
    messagePlaceholder: "Cuéntanos sobre tu consulta...",
    submit: "Enviar mensaje",
    submitting: "Enviando...",
    cancel: "Cancelar",
    successTitle: "¡Mensaje enviado!",
    successText: "Gracias por contactar con Darío. Te responderemos pronto.",
    error: "Error al enviar el formulario. Por favor intenta de nuevo.",
    required: "es requerido",
    invalidEmail: "Por favor ingresa un email válido",
    services: [
      { value: "salud-prevencion", label: "Salud, Prevención y Control de Peso" },
      { value: "nutricion-deporte", label: "Nutrición Deportiva Online" },
      { value: "coaching-personalizado", label: "Coaching Nutricional Personalizado" },
      { value: "talleres-grupales", label: "Talleres Grupales de Nutrición" },
      { value: "consulta-general", label: "Consulta General" },
    ],
  },
  en: {
    title: "Contact Darío",
    subtitle: "Fill out the form and we will get back to you soon",
    name: "Full Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "your@email.com",
    service: "Service of Interest",
    servicePlaceholder: "Select a service",
    message: "Message",
    messagePlaceholder: "Tell us about your inquiry...",
    submit: "Send Message",
    submitting: "Sending...",
    cancel: "Cancel",
    successTitle: "Message sent!",
    successText: "Thank you for contacting Darío. We will reply soon.",
    error: "Error sending the form. Please try again.",
    required: "is required",
    invalidEmail: "Please enter a valid email address",
    services: [
      { value: "salud-prevencion", label: "Health, Prevention and Weight Control" },
      { value: "nutricion-deporte", label: "Sports Nutrition Online" },
      { value: "coaching-personalizado", label: "Personalized Nutrition Coaching" },
      { value: "talleres-grupales", label: "Group Nutrition Workshops" },
      { value: "consulta-general", label: "General Inquiry" },
    ],
  },
};

export const ContactForm = ({ service, onClose }: ContactFormProps) => {
  const { language } = useLanguage();
  const t = translations[language as keyof typeof translations] || translations.es;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: service || "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Update service when prop changes
  useEffect(() => {
    if (service) {
      setFormData(prev => ({ ...prev, service }));
    }
  }, [service]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = `${t.name} ${t.required}`;
    }

    if (!formData.email.trim()) {
      newErrors.email = `${t.email} ${t.required}`;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t.invalidEmail;
    }

    if (!formData.service) {
      newErrors.service = `${t.service} ${t.required}`;
    }

    if (!formData.message.trim()) {
      newErrors.message = `${t.message} ${t.required}`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Use the real Formspree endpoint
      const response = await fetch("https://formspree.io/f/xdkzvawr", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          subject: `New inquiry: ${formData.service}`,
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setTimeout(() => {
          onClose();
          setIsSubmitted(false);
          setFormData({ name: "", email: "", service: service || "", message: "" });
        }, 3000);
      } else {
        throw new Error("Error sending form");
      }
    } catch (error) {
      setErrors({ submit: t.error });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  if (isSubmitted) {
    return (
      <div className="dm-success" role="status">
        <span className="dm-icon-tile dm-icon-tile--l">
          <DmIcon name="seal" />
        </span>
        <h2 className="dm-h2" id="contact-form-title">{t.successTitle}</h2>
        <p className="dm-text">{t.successText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="dm-form" noValidate>
      <div className="dm-form__head">
        <span className="dm-kicker">{person.name}</span>
        <h2 className="dm-h2" id="contact-form-title">{t.title}</h2>
        <p className="dm-text">{t.subtitle}</p>
      </div>

      <div className="dm-field">
        <label htmlFor="contact-name">{t.name} *</label>
        <input
          id="contact-name"
          className="dm-input"
          placeholder={t.namePlaceholder}
          autoComplete="name"
          value={formData.name}
          onChange={(e) => handleInputChange("name", e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          required
        />
        {errors.name && <span id="contact-name-error" className="dm-field__error">{errors.name}</span>}
      </div>

      <div className="dm-field">
        <label htmlFor="contact-email">{t.email} *</label>
        <input
          id="contact-email"
          className="dm-input"
          type="email"
          placeholder={t.emailPlaceholder}
          autoComplete="email"
          value={formData.email}
          onChange={(e) => handleInputChange("email", e.target.value)}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          required
        />
        {errors.email && <span id="contact-email-error" className="dm-field__error">{errors.email}</span>}
      </div>

      <div className="dm-field">
        <label htmlFor="contact-service">{t.service} *</label>
        <select
          id="contact-service"
          className="dm-input"
          value={formData.service}
          onChange={(e) => handleInputChange("service", e.target.value)}
          aria-invalid={!!errors.service}
          required
        >
          <option value="" disabled hidden>
            {t.servicePlaceholder}
          </option>
          {t.services.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
        {errors.service && <span className="dm-field__error">{errors.service}</span>}
      </div>

      <div className="dm-field">
        <label htmlFor="contact-message">{t.message} *</label>
        <textarea
          id="contact-message"
          className="dm-input"
          placeholder={t.messagePlaceholder}
          value={formData.message}
          onChange={(e) => handleInputChange("message", e.target.value)}
          aria-invalid={!!errors.message}
          rows={4}
          required
        />
        {errors.message && <span className="dm-field__error">{errors.message}</span>}
      </div>

      {errors.submit && (
        <p className="dm-field__error" role="alert" style={{ textAlign: "center", margin: 0 }}>
          {errors.submit}
        </p>
      )}

      <div className="dm-form__actions">
        <button type="submit" className="dm-btn dm-btn--primary dm-btn--lg" disabled={isSubmitting}>
          {isSubmitting ? <span className="dm-spinner" aria-hidden="true" /> : <DmIcon name="send" />}
          {isSubmitting ? t.submitting : t.submit}
        </button>
        <button type="button" className="dm-btn dm-btn--ghost dm-btn--lg" onClick={onClose} disabled={isSubmitting}>
          {t.cancel}
        </button>
      </div>
    </form>
  );
};
