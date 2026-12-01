import type { IconType } from "react-icons";
import {
  PiArrowDownBold,
  PiArrowLeftBold,
  PiArrowRightBold,
  PiArrowUpRightBold,
  PiBabyDuotone,
  PiBarbellDuotone,
  PiBowlFoodDuotone,
  PiBrainDuotone,
  PiBriefcaseDuotone,
  PiCalendarCheckDuotone,
  PiChatsCircleDuotone,
  PiCheckBold,
  PiClipboardTextDuotone,
  PiClockDuotone,
  PiDnaDuotone,
  PiEnvelopeSimpleDuotone,
  PiFlowerLotusDuotone,
  PiForkKnifeDuotone,
  PiGlobeHemisphereWestDuotone,
  PiHandshakeDuotone,
  PiHeartbeatDuotone,
  PiHouseDuotone,
  PiInstagramLogoDuotone,
  PiLeafDuotone,
  PiLinkedinLogoDuotone,
  PiListBold,
  PiMapPinDuotone,
  PiMoonDuotone,
  PiPaperPlaneTiltDuotone,
  PiPersonSimpleRunDuotone,
  PiPhoneCallDuotone,
  PiPlusBold,
  PiQuestionDuotone,
  PiScalesDuotone,
  PiSealCheckDuotone,
  PiShieldCheckDuotone,
  PiSparkleDuotone,
  PiStudentDuotone,
  PiSunDuotone,
  PiTargetDuotone,
  PiTranslateDuotone,
  PiUserCircleDuotone,
  PiUsersThreeDuotone,
  PiVirusDuotone,
  PiXBold,
} from "react-icons/pi";

export const icons = {
  arrowDown: PiArrowDownBold,
  arrowLeft: PiArrowLeftBold,
  arrowRight: PiArrowRightBold,
  arrowUpRight: PiArrowUpRightBold,
  baby: PiBabyDuotone,
  barbell: PiBarbellDuotone,
  bowl: PiBowlFoodDuotone,
  brain: PiBrainDuotone,
  briefcase: PiBriefcaseDuotone,
  calendar: PiCalendarCheckDuotone,
  chats: PiChatsCircleDuotone,
  check: PiCheckBold,
  clipboard: PiClipboardTextDuotone,
  clock: PiClockDuotone,
  dna: PiDnaDuotone,
  email: PiEnvelopeSimpleDuotone,
  lotus: PiFlowerLotusDuotone,
  fork: PiForkKnifeDuotone,
  globe: PiGlobeHemisphereWestDuotone,
  handshake: PiHandshakeDuotone,
  heartbeat: PiHeartbeatDuotone,
  home: PiHouseDuotone,
  instagram: PiInstagramLogoDuotone,
  leaf: PiLeafDuotone,
  linkedin: PiLinkedinLogoDuotone,
  menu: PiListBold,
  pin: PiMapPinDuotone,
  moon: PiMoonDuotone,
  send: PiPaperPlaneTiltDuotone,
  run: PiPersonSimpleRunDuotone,
  phone: PiPhoneCallDuotone,
  plus: PiPlusBold,
  question: PiQuestionDuotone,
  scales: PiScalesDuotone,
  seal: PiSealCheckDuotone,
  shield: PiShieldCheckDuotone,
  sparkle: PiSparkleDuotone,
  student: PiStudentDuotone,
  sun: PiSunDuotone,
  target: PiTargetDuotone,
  translate: PiTranslateDuotone,
  user: PiUserCircleDuotone,
  users: PiUsersThreeDuotone,
  virus: PiVirusDuotone,
  close: PiXBold,
} satisfies Record<string, IconType>;

export type DmIconName = keyof typeof icons;

export const DmIcon = ({ name, className }: { name: DmIconName; className?: string }) => {
  const Cmp = icons[name];
  return <Cmp aria-hidden="true" focusable="false" className={className} />;
};

/* Hairline "specimen" glyphs: botanical cross-sections, 1px stroke */
export type GlyphName = "citrus" | "grain" | "rings" | "seed";

export const Glyph = ({ name, className }: { name: GlyphName; className?: string }) => {
  const common = {
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
    className,
  };
  switch (name) {
    case "citrus":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="13" />
          <circle cx="16" cy="16" r="10.5" />
          <circle cx="16" cy="16" r="1.6" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const r = (a * Math.PI) / 180;
            return (
              <line
                key={a}
                x1={16 + Math.cos(r) * 2.4}
                y1={16 + Math.sin(r) * 2.4}
                x2={16 + Math.cos(r) * 10}
                y2={16 + Math.sin(r) * 10}
              />
            );
          })}
        </svg>
      );
    case "grain":
      return (
        <svg {...common}>
          <path d="M16 3.5c6 3.2 8.5 8.4 8.5 13.2S20.6 28.5 16 28.5 7.5 21.5 7.5 16.7 10 6.7 16 3.5Z" />
          <path d="M16 7v19" />
          <path d="M11.5 22.5c1.4 1.8 2.9 2.7 4.5 2.7" />
          <ellipse cx="13" cy="23.6" rx="1.4" ry="2.1" transform="rotate(-35 13 23.6)" />
        </svg>
      );
    case "rings":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="13" />
          <circle cx="16" cy="16" r="9" />
          <circle cx="16" cy="16" r="5" />
          <circle cx="16" cy="16" r="1.4" />
        </svg>
      );
    case "seed":
      return (
        <svg {...common}>
          <ellipse cx="16" cy="12" rx="6.5" ry="8.5" />
          <path d="M16 4.5c-1.8 2.5-2.6 5-2.6 7.5" />
          <path d="M16 20.5c0 3 1.2 5.2 3.6 7" />
          <path d="M19.6 27.5c.9-.2 1.8-.7 2.4-1.4" />
        </svg>
      );
  }
};
