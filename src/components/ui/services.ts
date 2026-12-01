import type { DmIconName, GlyphName } from "./icons";

/** Service order matches `about.services.services` in both languages. */
export type ServiceMeta = {
  route: string;
  icon: DmIconName;
  glyph: GlyphName;
  /** Category colour (CSS value) used for coding the service across the site */
  cat: string;
  anchor?: string;
};

export const serviceMeta: ServiceMeta[] = [
  { route: "/salud-prevencion-control-peso", icon: "shield", glyph: "citrus", cat: "var(--beet)" },
  { route: "/nutricion-deporte-online", icon: "barbell", glyph: "grain", cat: "var(--grain)" },
  { route: "/talleres-grupales-nutricion", icon: "users", glyph: "rings", cat: "var(--signal)" },
  { route: "/coaching-nutricional-personalizado", icon: "target", glyph: "seed", cat: "var(--ink-2)", anchor: "coaching-personal-1-a-1" },
];

export const pad2 = (n: number) => String(n).padStart(2, "0");

/** UI-only: turn an IANA time zone ("Europe/Madrid") into a human place label. */
const TZ_PLACES: Record<string, string> = {
  "Europe/Madrid": "Madrid, ES",
};

export const cityFromTz = (tz: string) =>
  TZ_PLACES[tz] ?? (tz.split("/").pop() ?? tz).replace(/_/g, " ");
