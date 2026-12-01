"use client";

import React from "react";

interface LanguageToggleProps {
  language: string;
  setLanguage: (language: string) => void;
}

const LANGS = ["es", "en"] as const;

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ language, setLanguage }) => {
  const change = (lang: string) => {
    if (lang === language) return;
    const root = document.documentElement;
    root.classList.remove("dm-lang-swap");
    void root.offsetWidth;
    root.classList.add("dm-lang-swap");
    window.setTimeout(() => setLanguage(lang), 120);
    window.setTimeout(() => root.classList.remove("dm-lang-swap"), 400);
  };

  const i = Math.max(0, LANGS.indexOf(language as (typeof LANGS)[number]));

  return (
    <div
      className="dm-seg"
      role="group"
      aria-label="Language"
      style={{ ["--segs" as string]: LANGS.length, ["--i" as string]: i }}
    >
      <span className="dm-seg__thumb" aria-hidden="true" />
      {LANGS.map((lang) => (
        <button key={lang} type="button" aria-pressed={language === lang} onClick={() => change(lang)}>
          {lang}
        </button>
      ))}
    </div>
  );
};
