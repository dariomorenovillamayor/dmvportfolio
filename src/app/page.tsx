"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getContent } from "../resources/content";
import { translations } from "../resources/translations";
import { useLanguage } from "@/components/LanguageProvider";
import { useContact } from "@/components/ContactProvider";
import { TimeDisplay } from "@/components/Header";
import { DmIcon, Glyph, type DmIconName } from "@/components/ui/icons";
import { cityFromTz, pad2, serviceMeta } from "@/components/ui/services";

type Service = { title: string; description: string; details?: string[] };

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` }) as React.CSSProperties;

/** Short, human readable handle for each social link */
const handle = (link: string) => {
  if (link.startsWith("mailto:")) return link.replace("mailto:", "");
  try {
    const url = new URL(link);
    const last = decodeURIComponent(url.pathname.split("/").filter(Boolean).pop() ?? "");
    if (url.hostname.includes("instagram")) return `@${last}`;
    if (url.hostname.includes("linkedin")) return `in/${last}`;
    return url.hostname;
  } catch {
    return link;
  }
};

export default function Page() {
  const { language } = useLanguage();
  const { openContact } = useContact();
  const es = language === "es";
  const content = useMemo(() => getContent(language), [language]);
  const { person, social, home, about } = content;
  const t = translations[language as "es" | "en"] ?? translations.es;
  const studies = t.about.studies;
  const experience = t.about.experience;
  const services: Service[] = about.services.services;

  // Mobile services carousel: explicit prev/next + "n / total" for clarity
  const indexRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [slide, setSlide] = useState(0);
  const [showDock, setShowDock] = useState(false);

  useEffect(() => {
    const track = indexRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && e.intersectionRatio > 0.6) setSlide(cards.indexOf(e.target as HTMLElement));
        });
      },
      { root: track, threshold: [0.6] },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [services.length]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setShowDock(!e.isIntersecting), { threshold: 0.05 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  const goTo = (i: number) => {
    const track = indexRef.current;
    const card = track?.children[i] as HTMLElement | undefined;
    if (!track || !card) return;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
  };

  return (
    <>
      {/* ================= HERO — specimen ================= */}
      <section className="dm-hero" ref={heroRef}>
        <div className="dm-wrap dm-hero__grid">
          <div className="dm-hero__copy">
            <div className="dm-readouts dm-mono dm-enter" suppressHydrationWarning>
              <span className="dm-label" style={{ color: "var(--ink)" }}>
                {person.role}
              </span>
              {person.location && <span>{cityFromTz(person.location)}</span>}
              <span>
                <TimeDisplay timeZone={person.location} />
              </span>
              {person.languages.length > 0 && (
                <span className="dm-show-m">{person.languages.join(" / ")}</span>
              )}
            </div>

            <h1 className="dm-display dm-hero__name">
              <span className="dm-enter" style={d(80)}>
                {person.firstName}
              </span>
              <span className="dm-enter" style={d(180)}>
                {person.lastName}
              </span>
            </h1>

            <p className="dm-lead dm-enter" style={d(300)}>
              {home.subline}
            </p>

            <div className="dm-hero__actions dm-enter" style={d(420)}>
              {about.services.display && (
                <a href="#services" className="dm-btn dm-btn--primary dm-btn--lg">
                  {about.services.title}
                  <DmIcon name="arrowDown" className="dm-arrow-d" />
                </a>
              )}
              <div className="dm-socials">
                {social.map((item) => (
                  <a key={item.name} href={item.link} target="_blank" rel="noopener noreferrer" className="dm-link">
                    <DmIcon name={item.icon as DmIconName} />
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <figure className="dm-scan" style={{ margin: 0 }}>
            <span className="dm-scan__bracket dm-scan__bracket--tl" aria-hidden="true" />
            <span className="dm-scan__bracket dm-scan__bracket--tr" aria-hidden="true" />
            <span className="dm-scan__bracket dm-scan__bracket--bl" aria-hidden="true" />
            <span className="dm-scan__bracket dm-scan__bracket--br" aria-hidden="true" />
            <svg className="dm-scan__ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <rect className="dm-scan__seg dm-scan__seg--1" x="1" y="1" width="98" height="98" rx="1.5" pathLength="300" />
              <rect className="dm-scan__seg dm-scan__seg--2" x="1" y="1" width="98" height="98" rx="1.5" pathLength="300" />
              <rect className="dm-scan__seg dm-scan__seg--3" x="1" y="1" width="98" height="98" rx="1.5" pathLength="300" />
            </svg>
            <div className="dm-scan__img">
              <Image
                src={person.avatar}
                alt={person.name}
                fill
                priority
                sizes="(max-width: 768px) 40vw, 420px"
              />
            </div>
            <span className="dm-scan__line" aria-hidden="true" />
            {person.location && (
              <figcaption className="dm-scan__read dm-scan__read--tl dm-mono">
                <DmIcon name="pin" />
                {cityFromTz(person.location)}
              </figcaption>
            )}
            {person.languages.length > 0 && (
              <span className="dm-scan__read dm-scan__read--br dm-mono">
                <DmIcon name="translate" />
                {person.languages.join(" / ")}
              </span>
            )}
          </figure>
        </div>
      </section>

      {/* ================= SERVICES — index + matrix ================= */}
      {about.services.display && (
        <section className="dm-section dm-section--near" id="services">
          <div className="dm-wrap">
            <div className="dm-rule dm-rule--gap" aria-hidden="true" />
            <div className="dm-section-head" data-reveal>
              <span className="dm-label dm-mono">
                <b>01</b>
                {person.role}
              </span>
              <h2 className="dm-h2">{about.services.title}</h2>
            </div>

            <div className="dm-services">
              <div
                className="dm-index"
                ref={indexRef}
                role="region"
                aria-roledescription={es ? "carrusel" : "carousel"}
                aria-label={about.services.title}
              >
                {services.map((service, index) => {
                  const meta = serviceMeta[index];
                  return (
                    <Link
                      key={service.title}
                      id={meta?.anchor}
                      href={meta?.route ?? "/"}
                      className="dm-row"
                      aria-roledescription={es ? "diapositiva" : "slide"}
                      data-reveal
                      style={{ ...d(index * 70), ...(meta ? { ["--cat" as string]: meta.cat } : {}) }}
                    >
                      <span className="dm-row__idx dm-mono">{pad2(index + 1)}</span>
                      <div className="dm-row__title">
                        {meta && <Glyph name={meta.glyph} className="dm-row__glyph" />}
                        <h3 className="dm-h3">{service.title}</h3>
                      </div>
                      <div className="dm-row__body">
                        <p className="dm-text">{service.description}</p>
                        {service.details && (
                          <div className="dm-row__tags">
                            {service.details.map((detail) => (
                              <span key={detail} className="dm-tag">
                                {detail}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <span className="dm-row__go" aria-hidden="true">
                        <DmIcon name="arrowRight" />
                      </span>
                    </Link>
                  );
                })}
              </div>
              <div className="dm-carousel-ctl">
                <button
                  type="button"
                  className="dm-icon-btn"
                  aria-label={es ? "Servicio anterior" : "Previous service"}
                  disabled={slide === 0}
                  onClick={() => goTo(slide - 1)}
                >
                  <DmIcon name="arrowLeft" />
                </button>
                <span className="dm-mono" aria-live="polite">
                  {pad2(slide + 1)} / {pad2(services.length)}
                </span>
                <button
                  type="button"
                  className="dm-icon-btn"
                  aria-label={es ? "Siguiente servicio" : "Next service"}
                  disabled={slide === services.length - 1}
                  onClick={() => goTo(slide + 1)}
                >
                  <DmIcon name="arrowRight" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================= DATASHEET ================= */}
      <section className="dm-section dm-section--flush">
        <div className="dm-wrap dm-sheetgrid">
          <div className="dm-spec" data-reveal>
            <div className="dm-colhead">
              <span className="dm-label dm-mono">
                <b>02</b>
                {studies.title}
              </span>
              <span className="dm-mono" style={{ color: "var(--ink-3)" }}>
                {pad2(studies.institutions.length)}
              </span>
            </div>
            <div className="dm-spec__list">
              {studies.institutions.map((inst: { name: string; description: string }, i: number) => (
                <div key={inst.name} className="dm-spec__row">
                  <span className="dm-mono">{pad2(i + 1)}</span>
                  <h3 className="dm-h4">{inst.name}</h3>
                  <p className="dm-text">{inst.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="dm-experience" data-reveal style={d(120)}>
            <div className="dm-colhead">
              <span className="dm-label dm-mono">
                <b>03</b>
                {experience.title}
              </span>
            </div>
            <div className="dm-experience__body">
              <p className="dm-quote">{experience.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CLOSING CONSOLE (contact + FAQ) ================= */}
      <section className="dm-section dm-section--flush">
        <div className="dm-wrap">
          <div className="dm-console" data-reveal>
            <div className="dm-console__head">
              <span className="dm-label dm-mono">
                <b>04</b>
                {person.name}
              </span>
              <h2 className="dm-h2">{es ? "Contactar con Darío" : "Contact Darío"}</h2>
              <p className="dm-lead">
                {es
                  ? "Completa el formulario y te responderemos en breve"
                  : "Fill out the form and we will get back to you soon"}
              </p>
            </div>
            <div className="dm-console__panel dm-mono" suppressHydrationWarning>
              <div>
                <span>
                  <span className="dm-pulse dm-pulse--static" aria-hidden="true" style={{ marginRight: 8 }} />
                  {es ? "Ubicación" : "Location"}
                </span>
                <span>{cityFromTz(person.location)}</span>
              </div>
              <div>
                <span>{es ? "Hora local" : "Local time"}</span>
                <span>
                  <TimeDisplay timeZone={person.location} />
                </span>
              </div>
              <div>
                <span>{es ? "Idiomas" : "Languages"}</span>
                <span>{person.languages.join(" / ")}</span>
              </div>
              {social.map((item) => (
                <div key={item.name}>
                  <span>{item.name}</span>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", textTransform: "none" }}
                  >
                    {handle(item.link)} ↗
                  </a>
                </div>
              ))}
            </div>
            <div className="dm-console__actions">
              <button type="button" className="dm-btn dm-btn--primary dm-btn--lg" onClick={() => openContact("consulta-general")}>
                <DmIcon name="email" />
                {es ? "Contactar" : "Contact"}
              </button>
              <Link href="/preguntas-frecuentes" className="dm-btn dm-btn--ghost dm-btn--lg">
                <DmIcon name="question" />
                {es ? "Preguntas Frecuentes" : "FAQ"}
                <DmIcon name="arrowUpRight" className="dm-arrow-r" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile thumb dock: appears once the hero leaves the screen */}
      <div className={`dm-dock${showDock ? " is-on" : ""}`} aria-hidden={!showDock}>
        {about.services.display && (
          <a href="#services" className="dm-btn dm-btn--ghost" tabIndex={showDock ? 0 : -1}>
            {about.services.title}
          </a>
        )}
        <button
          type="button"
          className="dm-btn dm-btn--primary"
          tabIndex={showDock ? 0 : -1}
          onClick={() => openContact("consulta-general")}
        >
          <DmIcon name="email" />
          {es ? "Contactar" : "Contact"}
        </button>
      </div>
    </>
  );
}
