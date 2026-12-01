"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "es",
  setLanguage: () => {},
});

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  // Server and first client render always use "es" so hydration matches;
  // the stored preference is applied right after mount.
  const [language, setLanguage] = useState("es");
  const loaded = useRef(false);

  useEffect(() => {
    const stored = localStorage.getItem("language");
    if (stored && stored !== "es") setLanguage(stored);
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    localStorage.setItem("language", language);
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};
