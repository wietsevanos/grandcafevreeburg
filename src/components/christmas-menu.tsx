import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import hollyMark from "@/assets/kerst-holly.png";

export const CHRISTMAS_MENU_URL = "/menus/kerstmenu-2026.pdf";
export const CHRISTMAS_BRUNCH_URL = "/menus/kerstbrunch-2026.pdf";
export const CHRISTMAS_DINER_URL = "/menus/kerstdiner-2026.pdf";
// 1 januari 2027 00:00 Europe/Amsterdam (CET, UTC+1) — daarna is alles weer zoals voorheen
export const CHRISTMAS_END = Date.parse("2027-01-01T00:00:00+01:00");

export function isChristmasActive(now: number = Date.now()) {
  return now < CHRISTMAS_END;
}

export function useChristmasActive() {
  const [active, setActive] = useState(() => isChristmasActive());
  useEffect(() => {
    const now = Date.now();
    setActive(isChristmasActive(now));
    if (!isChristmasActive(now)) return;
    const ms = Math.min(CHRISTMAS_END - now, 2_147_000_000);
    const t = setTimeout(() => setActive(isChristmasActive()), ms + 50);
    return () => clearTimeout(t);
  }, []);
  return active;
}

/** Hulsttak uit de aangeleverde png, rechtop en zonder effecten. */
function HollyMark({ className = "" }: { className?: string }) {
  return (
    <img
      src={hollyMark}
      alt=""
      aria-hidden="true"
      width={433}
      height={433}
      decoding="async"
      className={`object-contain ${className}`}
    />
  );
}

/** Compacte glazen aankondiging in de hero: één knop. */
export function ChristmasAnnouncement() {
  const active = useChristmasActive();
  if (!active) return null;
  return (
    <div className="xmas-highlight mt-8 md:mt-10 mx-auto w-fit max-w-full rounded-2xl border border-cream/20 bg-foreground/30 backdrop-blur-md px-4 py-3 md:px-5 text-cream shadow-[0_16px_40px_-20px_rgba(0,0,0,0.6)] flex flex-col md:flex-row items-center gap-3 md:gap-5">
      <div className="flex items-center gap-3">
        <HollyMark className="h-9 w-9 shrink-0" />
        <div className="text-left leading-tight">
          <p className="text-[10px] uppercase tracking-[0.2em] text-gold">Kerstmenu 2026</p>
          <p className="text-xs md:text-sm text-cream/85">24, 25 &amp; 26 december · € 75,00 per persoon</p>
        </div>
      </div>
      <span className="hidden md:block h-6 w-px bg-cream/20" aria-hidden="true" />
      <a
        href={CHRISTMAS_MENU_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-full bg-bordeaux px-4 py-1.5 text-xs whitespace-nowrap font-medium text-cream hover:opacity-90 transition-opacity"
      >
        Bekijk het kerstmenu <ArrowRight className="h-3 w-3" />
      </a>
    </div>
  );
}

type ChristmasCard = {
  id: string;
  title: string;
  url: string;
  date: string;
  price: string;
  cta: string;
  note?: string;
};

const CHRISTMAS_CARDS: ChristmasCard[] = [
  {
    id: "kerstbrunch",
    title: "Kerstbrunch",
    url: CHRISTMAS_BRUNCH_URL,
    date: "25 & 26 december",
    price: "€ 49,50 per persoon",
    cta: "Bekijk de kerstbrunch",
  },
  {
    id: "kerstdiner",
    title: "Kerstdiner",
    url: CHRISTMAS_DINER_URL,
    date: "24, 25 & 26 december",
    price: "€ 75,00 per persoon",
    cta: "Bekijk het kerstdiner",
    note: "Wij serveren een vast kerstmenu. Voor onze vegetarische gasten hebben wij een volledig vegetarisch menu samengesteld. U hoeft dus niet per gang een keuze te maken.",
  },
];

/** Twee gelijkwaardige kaarten naast elkaar, met één centrale reserveerknop. */
export function ChristmasMenuCard() {
  const active = useChristmasActive();
  if (!active) return null;
  return (
    <div className="max-w-6xl mx-auto mt-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
        {CHRISTMAS_CARDS.map((card) => (
          <div
            key={card.id}
            className="xmas-highlight relative flex h-full flex-col items-center overflow-hidden rounded-2xl border border-gold/30 bg-cream/[0.04] p-6 text-center md:p-8"
          >
            <div className="absolute -top-12 -left-12 h-40 w-40 rounded-full bg-bordeaux/20 blur-3xl pointer-events-none" />
            <div className="relative flex flex-1 flex-col items-center">
              <HollyMark className="h-11 w-11 mb-3" />
              <h3 className="font-display text-2xl md:text-3xl text-cream mb-2">
                {card.title} <span className="italic text-gold">2026</span>
              </h3>
              <p className="text-sm text-cream/65">{card.date}</p>
              <p className={`text-sm text-gold ${card.note ? "mb-3" : "mb-6"}`}>{card.price}</p>
              {card.note && (
                <p className="mb-6 max-w-sm text-center text-xs leading-relaxed text-gold/80 md:text-[13px]">
                  {card.note}
                </p>
              )}
              <a
                href={card.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost mt-auto w-full border-gold/40 text-cream hover:bg-cream hover:text-foreground hover:border-cream"
              >
                {card.cta} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <button type="button" className="btn-primary reserve-cta">
          Reserveer voor kerst
        </button>
      </div>
    </div>
  );
}
