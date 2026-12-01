"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { DmIcon, Glyph, type DmIconName } from "./icons";
import { pad2, type ServiceMeta } from "./services";

const delay = (i: number, step = 60): CSSProperties => ({ ["--d" as string]: `${i * step}ms` });

/* ---------- Hero ---------- */
export const ListingHero = ({
  title,
  subtitle,
  description,
  homeLabel,
  meta,
}: {
  title: string;
  subtitle?: string;
  description?: string;
  homeLabel: string;
  meta?: ServiceMeta;
}) => (
  <section className="dm-listing-hero" style={meta ? ({ ["--cat" as string]: meta.cat } as CSSProperties) : undefined}>
    <div className="dm-wrap dm-listing-hero__grid">
      <nav className="dm-crumbs dm-mono dm-enter" aria-label="Breadcrumb">
        {meta && <Glyph name={meta.glyph} className="dm-crumbs__glyph" />}
        <Link href="/">{homeLabel}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
      <h1 className="dm-h1 dm-enter" style={delay(1, 90)}>
        {title}
      </h1>
      {subtitle && (
        <p className="dm-listing-hero__sub dm-mono dm-enter" style={{ ...delay(2, 90), margin: 0 }}>
          {subtitle}
        </p>
      )}
      {description && (
        <p className="dm-listing-hero__desc dm-lead dm-enter" style={delay(3, 90)}>
          {description}
        </p>
      )}
    </div>
  </section>
);

/* ---------- Sticky tabs (Airbnb listing style) ---------- */
export const Tabs = ({ items, meta }: { items: { id: string; label: string }[]; meta?: ServiceMeta }) => {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-130px 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [items]);

  return (
    <div className="dm-tabs" style={meta ? ({ ["--cat" as string]: meta.cat } as CSSProperties) : undefined}>
      <div className="dm-wrap dm-tabs__inner dm-mono">
        {items.map((item, i) => (
          <a key={item.id} href={`#${item.id}`} className={active === item.id ? "is-active" : undefined}>
            <span style={{ opacity: 0.55 }}>{pad2(i + 1)}</span>
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
};

/* ---------- Layout ---------- */
export const Listing = ({ children, aside }: { children: ReactNode; aside?: ReactNode }) => (
  <div className="dm-wrap">
    <div className="dm-listing">
      <div className="dm-listing__main">{children}</div>
      {aside && <aside className="dm-listing__aside">{aside}</aside>}
    </div>
  </div>
);

export const Block = ({
  id,
  index,
  label,
  title,
  children,
}: {
  id: string;
  index: number;
  label: string;
  title?: string;
  children: ReactNode;
}) => (
  <section id={id} className="dm-block">
    <div className="dm-block__head" data-reveal>
      <span className="dm-label dm-mono">
        <b>{pad2(index)}</b>
        {label}
      </span>
      {title && <h2 className="dm-h2">{title}</h2>}
    </div>
    <div data-reveal style={delay(1, 80)}>
      {children}
    </div>
  </section>
);

/* ---------- Includes ---------- */
export const Includes = ({ items, icons }: { items: string[]; icons: DmIconName[] }) => (
  <ul className="dm-includes">
    {items.map((item, i) => (
      <li key={i}>
        <DmIcon name={icons[i % icons.length]} />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export const Checks = ({
  items,
  cols,
  marks,
  markLabel,
}: {
  items: string[];
  cols?: boolean;
  marks?: boolean[];
  markLabel?: string;
}) => (
  <ul className={`dm-checks${cols ? " dm-checks--cols" : ""}`}>
    {items.map((item, i) => (
      <li key={i} className={marks?.[i] ? "is-delta" : undefined}>
        <span>
          {item}
          {marks?.[i] && (
            <span className="dm-delta" title={markLabel} aria-label={markLabel}>
              Δ
            </span>
          )}
        </span>
        <DmIcon name="check" />
      </li>
    ))}
  </ul>
);

/** Features of plan `i` that the base plan does not include verbatim. */
const deltaMarks = (plans: Plan[], i: number) => {
  if (i === 0 || plans.length < 2) return undefined;
  const base = new Set(plans[0].features);
  return plans[i].features.map((f) => !base.has(f));
};

/* ---------- Price with odometer ---------- */
const parsePrice = (price: string) => {
  const m = price.match(/^(\D*)(\d+)(.*)$/);
  if (!m) return { prefix: "", value: 0, suffix: price, ok: false };
  return { prefix: m[1], value: parseInt(m[2], 10), suffix: m[3], ok: true };
};

export const Odometer = ({ price }: { price: string }) => {
  const p = parsePrice(price);
  if (!p.ok) return <span className="dm-odo">{price}</span>;
  return (
    <span className="dm-odo">
      <span className="dm-sr">{price}</span>
      <span aria-hidden="true">
        {p.prefix}
        <span className="dm-odo__num" style={{ ["--n" as string]: p.value }} />
        {p.suffix}
      </span>
    </span>
  );
};

/* ---------- Plans ---------- */
export type Plan = {
  title: string;
  price: string;
  period: string;
  monthlyPrice: string;
  features: string[];
};

export const PlanColumns = ({
  plans,
  selected,
  onSelect,
  monthlyLabel,
  deltaLabel,
}: {
  plans: Plan[];
  selected: number;
  onSelect: (i: number) => void;
  monthlyLabel: string;
  deltaLabel?: string;
}) => (
  <>
  <div className="dm-plancols" role="radiogroup" aria-label="Plan">
    {plans.map((plan, i) => (
      <div
        key={i}
        role="radio"
        tabIndex={selected === i ? 0 : -1}
        aria-checked={selected === i}
        className={`dm-plancol${selected === i ? " is-selected" : ""}`}
        onClick={() => onSelect(i)}
        onKeyDown={(e) => {
          const last = plans.length - 1;
          let next: number | null = null;
          if (e.key === "Enter" || e.key === " ") next = i;
          if (e.key === "ArrowRight" || e.key === "ArrowDown") next = i === last ? 0 : i + 1;
          if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = i === 0 ? last : i - 1;
          if (next === null) return;
          e.preventDefault();
          onSelect(next);
          const group = e.currentTarget.parentElement;
          (group?.children[next] as HTMLElement | undefined)?.focus();
        }}
      >
        <div className="dm-plancol__top dm-mono">
          <span>Plan {pad2(i + 1)}</span>
          {selected === i && <DmIcon name="check" />}
        </div>
        <h3 className="dm-h4">{plan.title}</h3>
        <div className="dm-plancol__price">
          <strong>{plan.price}</strong>
          <span className="dm-mono">/ {plan.period}</span>
        </div>
        <span className="dm-mono" style={{ color: "var(--ink-2)" }}>
          {plan.monthlyPrice} {monthlyLabel}
        </span>
        <Checks items={plan.features} marks={deltaMarks(plans, i)} markLabel={deltaLabel} />
      </div>
    ))}
  </div>
  {deltaLabel && plans.length > 1 && (
    <p className="dm-delta-legend dm-mono">
      <span className="dm-delta">Δ</span>
      {deltaLabel}
    </p>
  )}
  </>
);

export const BookingCard = ({
  plans,
  selected,
  onSelect,
  monthlyLabel,
  ctaLabel,
  onContact,
  deltaLabel,
}: {
  plans: Plan[];
  selected: number;
  onSelect: (i: number) => void;
  monthlyLabel: string;
  ctaLabel: string;
  onContact: () => void;
  moreLabel?: (n: number) => string;
  moreHref?: string;
  deltaLabel?: string;
}) => {
  const plan = plans[selected];
  return (
    <div className="dm-book">
      {plans.length > 1 && (
        <div
          className="dm-seg dm-seg--block"
          role="radiogroup"
          aria-label="Plan"
          style={{ ["--segs" as string]: plans.length, ["--i" as string]: selected }}
        >
          <span className="dm-seg__thumb" aria-hidden="true" />
          {plans.map((p, i) => (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={selected === i}
              aria-label={`${p.title} · ${p.price}`}
              tabIndex={selected === i ? 0 : -1}
              onClick={() => onSelect(i)}
              onKeyDown={(e) => {
                const last = plans.length - 1;
                let next: number | null = null;
                if (e.key === "ArrowRight" || e.key === "ArrowDown") next = i === last ? 0 : i + 1;
                if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = i === 0 ? last : i - 1;
                if (next === null) return;
                e.preventDefault();
                onSelect(next);
                (e.currentTarget.parentElement?.querySelectorAll("button")[next] as HTMLElement | undefined)?.focus();
              }}
            >
              {p.price}
            </button>
          ))}
        </div>
      )}
      <h3 className="dm-h4">{plan.title}</h3>
      <div className="dm-book__price">
        <Odometer price={plan.price} />
        <span className="dm-book__period dm-mono">/ {plan.period}</span>
      </div>
      <div className="dm-book__monthly dm-mono">
        <span>{monthlyLabel}</span>
        <span>{plan.monthlyPrice}</span>
      </div>
      <button type="button" className="dm-btn dm-btn--primary dm-btn--lg dm-btn--block" onClick={onContact}>
        <DmIcon name="email" />
        {ctaLabel}
      </button>
      <Checks items={plan.features} marks={deltaMarks(plans, selected)} markLabel={deltaLabel} />
    </div>
  );
};

export const InfoCard = ({
  label,
  title,
  lines,
  badge,
  ctaLabel,
  onContact,
}: {
  label: string;
  title?: string;
  lines: string[];
  badge?: string;
  ctaLabel: string;
  onContact: () => void;
}) => (
  <div className="dm-book">
    <div className="dm-book__head dm-mono">
      <span>{label}</span>
      <DmIcon name="seal" />
    </div>
    {title && <h3 className="dm-h3">{title}</h3>}
    {lines.map((l, i) => (
      <p key={i} className="dm-text">
        {l}
      </p>
    ))}
    {badge && <span className="dm-badge">{badge}</span>}
    <button type="button" className="dm-btn dm-btn--primary dm-btn--lg dm-btn--block" onClick={onContact}>
      <DmIcon name="email" />
      {ctaLabel}
    </button>
  </div>
);

/* ---------- Mobile booking bar ---------- */
export const BookBar = ({
  primary,
  secondary,
  ctaLabel,
  onContact,
  href,
  sheet,
  sheetLabel,
}: {
  primary: string;
  secondary?: string;
  ctaLabel: string;
  onContact: () => void;
  href?: string;
  /** When given, tapping the price opens this content in a bottom sheet. */
  sheet?: ReactNode;
  sheetLabel?: string;
}) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.add("dm-has-bookbar");
    return () => document.body.classList.remove("dm-has-bookbar");
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    document.body.classList.add("dm-plansheet-open");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("dm-plansheet-open");
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const priceInner = (
    <>
      <strong>
        {primary}
        {sheet && <DmIcon name="arrowUpRight" className="dm-bookbar__chev" />}
      </strong>
      {secondary && <span className="dm-mono">{secondary}</span>}
    </>
  );

  return (
    <>
      <div className="dm-bookbar">
        {sheet ? (
          <button
            type="button"
            className="dm-bookbar__price"
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            {priceInner}
          </button>
        ) : (
          <a className="dm-bookbar__price" href={href ?? "#"}>
            {priceInner}
          </a>
        )}
        <button type="button" className="dm-btn dm-btn--primary" onClick={onContact}>
          {ctaLabel}
        </button>
      </div>

      {sheet && open && (
        <>
          <div className="dm-sheet-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />
          <div className="dm-sheet dm-plansheet" role="dialog" aria-modal="true" aria-label={sheetLabel ?? primary}>
            <div className="dm-sheet__handle" aria-hidden="true" />
            <button
              type="button"
              className="dm-icon-btn dm-sheet__close"
              aria-label="Cerrar"
              onClick={() => setOpen(false)}
            >
              <DmIcon name="close" />
            </button>
            <div style={{ paddingTop: 40 }} onClickCapture={(e) => {
              // Contacting from inside the sheet closes it first
              if ((e.target as HTMLElement).closest(".dm-btn--primary")) setOpen(false);
            }}>
              {sheet}
            </div>
          </div>
        </>
      )}
    </>
  );
};

/* ---------- Disclosure list ---------- */
export const Disclosure = ({
  items,
}: {
  items: { title: string; body: ReactNode }[];
}) => (
  <div className="dm-disclosure">
    {items.map((item, i) => (
      <details key={i} open={i === 0}>
        <summary>
          <span className="dm-mono">{pad2(i + 1)}</span>
          <span>{item.title}</span>
          <span className="dm-disclosure__toggle" aria-hidden="true">
            <DmIcon name="plus" />
          </span>
        </summary>
        <div className="dm-disclosure__body">{item.body}</div>
      </details>
    ))}
  </div>
);

/* ---------- Pull quotes ---------- */
export const Pulls = ({ items }: { items: { label: string; text: string }[] }) => (
  <div className="dm-pulls">
    {items.map((item, i) => (
      <div key={i} className="dm-pull">
        <span className="dm-mono">
          <b>{pad2(i + 1)}</b>
          {item.label}
        </span>
        <p className="dm-quote">{item.text}</p>
      </div>
    ))}
  </div>
);

/* ---------- Closing console ---------- */
export const Closing = ({
  index,
  label,
  statement,
  title,
  subtitle,
  extra,
  contactLabel,
  backLabel,
  onContact,
}: {
  index: number;
  label: string;
  statement?: string;
  title: string;
  subtitle?: string;
  extra?: string;
  contactLabel: string;
  backLabel: string;
  onContact: () => void;
}) => (
  <section className="dm-section" style={{ paddingTop: 0 }}>
    <div className="dm-wrap" style={{ display: "grid", gap: "clamp(48px, 6vw, 88px)" }}>
      {statement && (
        <p className="dm-statement" data-reveal style={{ maxWidth: "18ch" }}>
          {statement}
        </p>
      )}
      <div className="dm-console" data-reveal>
        <div className="dm-console__head">
          <span className="dm-label dm-mono">
            <b>{pad2(index)}</b>
            {label}
          </span>
          <h2 className="dm-h2">{title}</h2>
          {subtitle && <p className="dm-lead">{subtitle}</p>}
          {extra && <p className="dm-lead">{extra}</p>}
        </div>
        <div className="dm-console__actions">
          <button type="button" className="dm-btn dm-btn--primary dm-btn--lg" onClick={onContact}>
            <DmIcon name="email" />
            {contactLabel}
          </button>
          <Link href="/" className="dm-btn dm-btn--ghost dm-btn--lg">
            <DmIcon name="arrowLeft" className="dm-arrow-l" />
            {backLabel}
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export const usePlanSelection = (initial = 0) => useState(initial);
