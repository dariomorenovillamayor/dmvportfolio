"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

import { display, person } from "@/resources";
import { getContent } from "@/resources/content";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";
import { useContact } from "@/components/ContactProvider";
import { DmIcon, type DmIconName } from "./ui/icons";
import { cityFromTz, pad2, serviceMeta } from "./ui/services";

type TimeDisplayProps = {
  timeZone: string;
  locale?: string;
  seconds?: boolean;
};

const TimeDisplay: React.FC<TimeDisplayProps> = ({ timeZone, locale = "en-GB", seconds = true }) => {
  const [currentTime, setCurrentTime] = useState(seconds ? "--:--:--" : "--:--");

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        ...(seconds ? { second: "2-digit" } : {}),
        hour12: false,
      };
      setCurrentTime(new Intl.DateTimeFormat(locale, options).format(new Date()));
    };
    updateTime();
    const intervalId = setInterval(updateTime, 1000);
    return () => clearInterval(intervalId);
  }, [timeZone, locale, seconds]);

  return <>{currentTime}</>;
};

export default TimeDisplay;
export { TimeDisplay };

export const Header = () => {
  const pathname = usePathname() ?? "";
  const { language, setLanguage } = useLanguage();
  const { openContact } = useContact();
  const [menuOpen, setMenuOpen] = useState(false);
  const { about, social } = getContent(language);
  const es = language === "es";

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="dm-bar">
        <div className="dm-wrap dm-bar__inner">
          <Link href="/" className="dm-brand" aria-label={person.name}>
            <span className="dm-mark" aria-hidden="true">DM</span>
            <span className="dm-brand__name">{person.name}</span>
          </Link>

          <div className="dm-status dm-mono" suppressHydrationWarning>
            <span className="dm-pulse" aria-hidden="true" />
            {display.location && <span className="dm-hide-m">{cityFromTz(person.location)}</span>}
            {display.location && display.time && <span className="dm-status__sep dm-hide-m">·</span>}
            {display.time && (
              <>
                <span className="dm-hide-m">
                  <TimeDisplay timeZone={person.location} />
                </span>
                <span className="dm-show-m">
                  <TimeDisplay timeZone={person.location} seconds={false} />
                </span>
              </>
            )}
          </div>

          <div className="dm-bar__right" suppressHydrationWarning>
            <LanguageToggle language={language} setLanguage={setLanguage} />
            {display.themeSwitcher && <ThemeToggle />}
            {pathname !== "/" && (
              <Link href="/" className="dm-icon-btn" aria-label="Home" title="Home">
                <DmIcon name="home" />
              </Link>
            )}
            <button type="button" className="dm-btn dm-btn--primary" onClick={() => openContact("consulta-general")}>
              {es ? "Contactar" : "Contact"}
            </button>
            <button
              type="button"
              className="dm-icon-btn dm-menu-btn"
              aria-label="Menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <DmIcon name="menu" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="dm-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="dm-menu__top">
            <Link href="/" className="dm-brand" onClick={() => setMenuOpen(false)}>
              <span className="dm-mark" aria-hidden="true">DM</span>
              {person.name}
            </Link>
            <button type="button" className="dm-icon-btn" aria-label="Close" onClick={() => setMenuOpen(false)}>
              <DmIcon name="close" />
            </button>
          </div>

          <nav className="dm-menu__nav">
            <Link href="/" onClick={() => setMenuOpen(false)}>
              <span className="dm-mono">00</span>
              {es ? "Inicio" : "Home"}
              <DmIcon name="arrowRight" />
            </Link>
            {about.services.services.map((s: { title: string }, i: number) => (
              <Link key={s.title} href={serviceMeta[i]?.route ?? "/"} onClick={() => setMenuOpen(false)}>
                <span className="dm-mono">{pad2(i + 1)}</span>
                {s.title}
                <DmIcon name="arrowRight" />
              </Link>
            ))}
            <Link href="/preguntas-frecuentes" onClick={() => setMenuOpen(false)}>
              <span className="dm-mono">{pad2(about.services.services.length + 1)}</span>
              {es ? "Preguntas Frecuentes" : "FAQ"}
              <DmIcon name="arrowRight" />
            </Link>
          </nav>

          <div className="dm-menu__controls">
            <LanguageToggle language={language} setLanguage={setLanguage} />
            {display.themeSwitcher && <ThemeToggle />}
          </div>

          <div className="dm-menu__social dm-mono">
            {social.map((item) => (
              <a key={item.name} href={item.link} target="_blank" rel="noopener noreferrer" className="dm-link">
                <DmIcon name={item.icon as DmIconName} />
                {item.name}
              </a>
            ))}
          </div>

          <button
            type="button"
            className="dm-btn dm-btn--primary dm-btn--lg dm-btn--block"
            onClick={() => {
              setMenuOpen(false);
              openContact("consulta-general");
            }}
          >
            <DmIcon name="email" />
            {es ? "Contactar" : "Contact"}
          </button>
        </div>
      )}
    </>
  );
};
