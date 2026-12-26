"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// One room, four events. An illustrated venue where every printable piece is a
// labelled hotspot, re-skinned per event type.

type EventKey = "corporate" | "mitzvah" | "wedding" | "birthday";

type Skin = {
  label: string;
  wall: string;
  floor: string;
  panel: string;
  ink: string;
  accent: string;
  mark: string;
  welcome: [string, string];
  boardTitle: string;
  bar: string;
  cutout: string;
  intro: string;
};

// Event names in the artwork are made up.
const EVENTS: Record<EventKey, Skin> = {
  corporate: {
    label: "Corporate",
    wall: "#DDE6E4",
    floor: "#B9C6C2",
    panel: "#12312E",
    ink: "#F4FBF8",
    accent: "#2FB79A",
    mark: "NORTHWIND",
    welcome: ["WELCOME", "Sales Kickoff"],
    boardTitle: "AGENDA",
    bar: "NORTHWIND",
    cutout: "N",
    intro:
      "Conferences, kickoffs, product launches, galas, and holiday parties, with your brand colors matched across every piece.",
  },
  mitzvah: {
    label: "Bar & bat mitzvahs",
    wall: "#E3E2F4",
    floor: "#BDBBDC",
    panel: "#2B2470",
    ink: "#FFFFFF",
    accent: "#FF6B4A",
    mark: "MAYA",
    welcome: ["MAYA'S", "Bat Mitzvah"],
    boardTitle: "FIND YOUR SEAT",
    bar: "MAYA'S MOCKTAILS",
    cutout: "13",
    intro:
      "One logo for the guest of honor, carried from the front door to the dance floor. This is the event type that uses every piece in the room.",
  },
  wedding: {
    label: "Weddings",
    wall: "#EFEAE1",
    floor: "#D3C7B4",
    panel: "#4B5A45",
    ink: "#FBF8F1",
    accent: "#A9793F",
    mark: "J & S",
    welcome: ["WELCOME", "Jo & Sam"],
    boardTitle: "SEATING",
    bar: "JO & SAM'S BAR",
    cutout: "&",
    intro:
      "Welcome signs, seating charts, bar menus, and a monogram on the dance floor, designed as a set that matches your invitations.",
  },
  birthday: {
    label: "Birthdays & parties",
    wall: "#FBE6DA",
    floor: "#E8BFA9",
    panel: "#A3264B",
    ink: "#FFF7F0",
    accent: "#F2A71B",
    mark: "LEO",
    welcome: ["CHEERS TO", "Leo"],
    boardTitle: "TONIGHT",
    bar: "LEO'S BAR",
    cutout: "50",
    intro:
      "Milestones, graduations, showers, and quinceañeras. A backdrop, a welcome sign, and one big cutout can carry the whole room.",
  },
};

const ORDER: EventKey[] = ["corporate", "mitzvah", "wedding", "birthday"];

type Piece = {
  name: string;
  material: string;
  body: string;
  /** Hotspot marker position in the 1200 × 540 drawing. */
  x: number;
  y: number;
};

const PIECES: Piece[] = [
  {
    name: "Door & window graphics",
    material: "Removable, frosted, or perforated vinyl",
    body: "Guests know they're in the right place before they park. Peels off when the night's over.",
    x: 118,
    y: 92,
  },
  {
    name: "Welcome sign",
    material: "Foam board, Ultraboard, or acrylic",
    body: "The first photo of the night. Foam board for one evening, acrylic if you're keeping it.",
    x: 296,
    y: 150,
  },
  {
    name: "Photo backdrop",
    material: "Fabric, vinyl, or rigid panels",
    body: "Step-and-repeat, media wall, or full scene, sized to the group shot instead of the selfie.",
    x: 520,
    y: 62,
  },
  {
    name: "Seating chart or agenda",
    material: "Acrylic, Ultraboard, or foam board",
    body: "Printed last, on purpose. Send final names late and we hold the layout ready.",
    x: 736,
    y: 122,
  },
  {
    name: "Bar front & menu",
    material: "Printed vinyl or rigid panels",
    body: "Everyone ends up at the bar. Wrap the front, match the menu.",
    x: 945,
    y: 226,
  },
  {
    name: "Cutouts & numbers",
    material: "Contour-cut foam board or Ultraboard",
    body: "Logos, ages, faces, mascots. Cut to shape and freestanding.",
    x: 1128,
    y: 172,
  },
  {
    name: "Dance floor decal",
    material: "Laminated floor vinyl",
    body: "A monogram or logo underfoot. We check the floor type with the venue first.",
    x: 560,
    y: 428,
  },
];

function Hot({
  index,
  active,
  onPick,
  children,
}: {
  index: number;
  active: number;
  onPick: (i: number) => void;
  children: ReactNode;
}) {
  return (
    <g
      onClick={() => onPick(index)}
      onPointerEnter={(e) => e.pointerType === "mouse" && onPick(index)}
      className="cursor-pointer transition-opacity duration-200 motion-reduce:transition-none"
      opacity={active === index ? 1 : 0.84}
    >
      {children}
    </g>
  );
}

export default function VenueWalkthrough() {
  const [event, setEvent] = useState<EventKey>("mitzvah");
  const [active, setActive] = useState(2);
  const uid = useId();
  const s = EVENTS[event];

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = ORDER[(ORDER.indexOf(event) + step + ORDER.length) % ORDER.length];
    setEvent(next);
    document.getElementById(`${uid}-tab-${next}`)?.focus();
  };

  const display = "var(--font-display)";
  const hot = { active, onPick: setActive };

  return (
    <div>
      <div role="tablist" aria-label="Event type" className="flex flex-wrap gap-2">
        {ORDER.map((k) => (
          <button
            key={k}
            id={`${uid}-tab-${k}`}
            type="button"
            role="tab"
            aria-selected={event === k}
            aria-controls={`${uid}-panel`}
            tabIndex={event === k ? 0 : -1}
            onClick={() => setEvent(k)}
            onKeyDown={onTabKey}
            className={cn(
              "min-h-[44px] rounded-full border px-5 text-[length:var(--text-secondary)] font-semibold transition-colors duration-150",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-neon-text)]",
              event === k
                ? "border-[var(--color-grave)] bg-[var(--color-grave)] text-[var(--color-toxic-text)]"
                : "border-[var(--color-hairline-strong)] bg-[var(--color-surface-1)] text-[var(--color-text-primary)] hover:border-[var(--color-text-primary)]",
            )}
          >
            {EVENTS[k].label}
          </button>
        ))}
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${event}`}>
        <p className="measure mt-5 text-[length:var(--text-body)] leading-relaxed text-[var(--color-text-secondary)] md:min-h-[3.6em]">
          {s.intro}
        </p>

        {/* Phones pan the room sideways; the list below carries the same content. */}
        <div className="-mx-6 mt-6 overflow-x-auto px-6 lg:mx-0 lg:px-0">
          <svg
            viewBox="0 0 1200 540"
            role="img"
            aria-label={`Illustrated ${s.label.toLowerCase()} venue showing seven printed pieces: ${PIECES.map((p) => p.name).join(", ")}.`}
            className="block h-auto w-full min-w-[820px]"
          >
            <rect width="1200" height="390" fill={s.wall} />
            <rect y="390" width="1200" height="150" fill={s.floor} />
            <rect y="380" width="1200" height="10" fill="#fff" opacity="0.65" />

            {/* 7 floor decal */}
            <Hot index={6} {...hot}>
              <ellipse cx="560" cy="466" rx="222" ry="52" fill={s.panel} />
              <ellipse cx="560" cy="466" rx="204" ry="45" fill="none" stroke={s.accent} strokeWidth="4" />
              <text x="560" y="0" transform="translate(0 482) scale(1 .62)" textAnchor="middle" fontSize={s.mark.length > 5 ? 46 : 60} fontFamily={display} fill={s.ink}>
                {s.mark}
              </text>
            </Hot>

            {/* 1 doors */}
            <Hot index={0} {...hot}>
              <rect x="34" y="92" width="168" height="298" fill={s.panel} />
              {[44, 122].map((x) => (
                <rect key={x} x={x} y="102" width="70" height="288" fill="#F7FBFC" opacity="0.92" />
              ))}
              <circle cx="118" cy="205" r="52" fill={s.accent} />
              <text x="118" y="222" textAnchor="middle" fontSize={s.cutout.length > 1 ? 44 : 50} fontFamily={display} fill="#fff">
                {s.cutout}
              </text>
              <rect x="44" y="330" width="148" height="34" fill={s.accent} opacity="0.35" />
              <rect x="107" y="268" width="4" height="42" fill={s.panel} />
              <rect x="125" y="268" width="4" height="42" fill={s.panel} />
            </Hot>

            {/* 2 welcome sign on an easel */}
            <Hot index={1} {...hot}>
              <path d="M262 420 296 170 330 420M296 180V404" stroke="#6B5B47" strokeWidth="7" fill="none" strokeLinecap="round" />
              <rect x="236" y="178" width="120" height="164" fill={s.panel} />
              <rect x="244" y="186" width="104" height="148" fill="none" stroke={s.accent} strokeWidth="2" />
              <text x="296" y="246" textAnchor="middle" fontSize="15" letterSpacing="1.5" fontWeight="600" fill={s.ink}>
                {s.welcome[0]}
              </text>
              <text x="296" y="280" textAnchor="middle" fontSize={s.welcome[1].length > 10 ? 12.5 : 20} fontFamily={display} fill={s.ink}>
                {s.welcome[1]}
              </text>
              <rect x="230" y="342" width="132" height="8" fill="#6B5B47" />
            </Hot>

            {/* 3 step-and-repeat */}
            <Hot index={2} {...hot}>
              <rect x="394" y="86" width="252" height="306" fill={s.panel} />
              {Array.from({ length: 6 }, (_, r) =>
                [0, 1, 2].map((c) => {
                  const x = 436 + c * 84;
                  const y = 124 + r * 48;
                  return (r + c) % 2 ? (
                    <circle key={`${r}${c}`} cx={x} cy={y} r="11" fill={s.accent} />
                  ) : (
                    <text key={`${r}${c}`} x={x} y={y + 5} textAnchor="middle" fontSize={s.mark.length > 5 ? 12 : 19} fontWeight="700" fill={s.ink}>
                      {s.mark}
                    </text>
                  );
                }),
              )}
              <path d="M388 82V398M652 82V398" stroke="#5E6664" strokeWidth="6" strokeLinecap="round" />
            </Hot>

            {/* 4 seating chart / agenda, clear acrylic */}
            <Hot index={3} {...hot}>
              <rect x="678" y="148" width="116" height="206" rx="4" fill="#fff" opacity="0.85" />
              <text x="736" y="178" textAnchor="middle" fontSize="11" letterSpacing="1" fontWeight="700" fill={s.panel}>
                {s.boardTitle}
              </text>
              {Array.from({ length: 9 }, (_, r) =>
                [692, 742].map((x) => (
                  <rect key={`${x}${r}`} x={x} y={196 + r * 16} width={r % 3 ? 38 : 26} height="5" rx="2" fill={r % 3 ? s.panel : s.accent} opacity={r % 3 ? 0.45 : 1} />
                )),
              )}
              {[[686, 156], [786, 156], [686, 346], [786, 346]].map(([x, y]) => (
                <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill={s.accent} />
              ))}
              <path d="M700 354V410M772 354V410M688 410H784" stroke="#8A8F8D" strokeWidth="6" strokeLinecap="round" />
            </Hot>

            {/* 5 bar */}
            <Hot index={4} {...hot}>
              <rect x="826" y="268" width="238" height="12" fill="#6B5B47" />
              <rect x="834" y="280" width="222" height="134" fill={s.panel} />
              <path d="M834 388H1056" stroke={s.accent} strokeWidth="8" />
              <text x="945" y="346" textAnchor="middle" fontSize={s.bar.length > 12 ? 17 : 26} fontFamily={display} fill={s.ink}>
                {s.bar}
              </text>
              {[858, 878, 1004].map((x) => (
                <path key={x} d={`M${x - 7} 268V242l4-8v-16h6v16l4 8v26Z`} fill={s.accent} />
              ))}
              <rect x="1022" y="222" width="32" height="46" fill="#fff" />
              <path d="M1028 234h20M1028 243h20M1028 252h14" stroke={s.panel} strokeWidth="2.5" />
            </Hot>

            {/* 6 freestanding cutout */}
            <Hot index={5} {...hot}>
              <text
                x="1128"
                y="424"
                textAnchor="middle"
                fontSize={s.cutout.length > 1 ? 80 : 140}
                fontFamily={display}
                fill={s.accent}
                stroke="#fff"
                strokeWidth="10"
                paintOrder="stroke"
                strokeLinejoin="round"
              >
                {s.cutout}
              </text>
              <rect x="1078" y="424" width="100" height="8" fill={s.panel} />
            </Hot>

            {PIECES.map((p, i) => {
              const y = i === 5 && s.cutout.length > 1 ? 332 : i === 5 ? 288 : p.y;
              return (
                <g key={p.name} onClick={() => setActive(i)} className="cursor-pointer">
                  <circle cx={p.x} cy={y} r="19" fill={active === i ? "#BFFF00" : "#111714"} stroke="#fff" strokeWidth="3" />
                  <text x={p.x} y={y + 6} textAnchor="middle" fontSize="17" fontWeight="700" fill={active === i ? "#111714" : "#fff"}>
                    {i + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <ol className="mt-8 grid grid-cols-1 gap-x-10 border-t border-[var(--color-hairline-strong)] md:grid-cols-2">
        {PIECES.map((p, i) => (
          <li key={p.name} className="border-b border-[var(--color-hairline-strong)] md:last:col-span-2">
            <button
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className="flex w-full gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-neon-text)]"
            >
              <span
                className={cn(
                  "tabular mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[length:var(--text-secondary)] font-bold transition-colors duration-150",
                  active === i
                    ? "bg-[var(--color-toxic)] text-[var(--color-grave)]"
                    : "bg-[var(--color-grave)] text-white",
                )}
              >
                {i + 1}
              </span>
              <span className="block">
                <span className="block text-[length:var(--text-h4)] font-semibold leading-snug text-[var(--color-text-primary)]">
                  {p.name}
                </span>
                <span className="mt-1 block text-[length:var(--text-secondary)] font-medium text-[var(--color-neon-text)]">
                  {p.material}
                </span>
                <span className="mt-1.5 block text-[length:var(--text-secondary)] leading-relaxed text-[var(--color-text-secondary)]">
                  {p.body}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
