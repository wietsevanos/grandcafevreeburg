import { Clock } from "lucide-react";
import hollyMark from "@/assets/kerst-holly.png";
import { useChristmasLunchClosureActive, useHolidayHoursActive } from "@/lib/holiday-hours";

// Dezelfde uitzonderingen als de melding hieronder, kort op een rij.
const exceptions = [
  { day: "Zo 27 dec", time: "Gesloten", closed: true },
  { day: "Do 31 dec", time: "Gesloten", closed: true },
  { day: "Vr 1 jan", time: "Vanaf 16.00", closed: false },
];

/**
 * Compacte melding over de aangepaste openingstijden rond de jaarwisseling,
 * direct onder de hero. Verdwijnt automatisch zodra 1 januari 2027 voorbij is.
 */
export function HolidayHoursAnnouncement() {
  const active = useHolidayHoursActive();
  if (!active) return null;

  return (
    <section
      aria-label="Aangepaste openingstijden rond de jaarwisseling"
      className="relative overflow-hidden border-y border-border bg-secondary/70"
    >
      <div className="container-x relative py-8 md:py-10">
        <div className="mx-auto flex max-w-4xl flex-col gap-5 rounded-2xl border border-bordeaux/15 bg-background/85 px-6 py-6 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.35)] md:flex-row md:items-center md:gap-8 md:px-9 md:py-7">
          <span className="mx-auto grid h-11 w-11 shrink-0 place-items-center rounded-full border border-bordeaux/25 bg-bordeaux/[0.06] text-bordeaux md:mx-0">
            <Clock className="h-5 w-5" aria-hidden="true" />
          </span>

          <div className="flex-1 text-center leading-snug md:text-left">
            <p className="mb-1.5 text-[10px] uppercase tracking-[0.22em] text-bordeaux md:text-[11px]">
              Tijdens de feestdagen
            </p>
            <h2 className="font-display mb-1.5 text-2xl md:text-[1.75rem]">
              Openingstijden rond de jaarwisseling
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
              Op 27 en 31 december zijn wij gesloten. Op 1 januari verwelkomen we je vanaf 16.00 uur voor
              een feestelijke start van het nieuwe jaar!
            </p>
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-2 md:min-w-[10rem] md:flex-col md:items-stretch md:gap-1.5">
            {exceptions.map((item) => (
              <li
                key={item.day}
                className="flex items-center justify-between gap-3 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs whitespace-nowrap"
              >
                <span className="text-muted-foreground">{item.day}</span>
                <span className={item.closed ? "italic text-bordeaux" : "font-medium text-bordeaux"}>
                  {item.time}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Smalle melding direct onder de header, alleen zichtbaar tot 25 december 2026. */
export function ChristmasLunchClosureAnnouncement() {
  const active = useChristmasLunchClosureActive();
  if (!active) return null;

  return (
    <section
      aria-label="Gesloten voor de lunch op 24 december"
      className="xmas-highlight relative border-b border-gold/40 bg-foreground pt-20 text-cream md:pt-[5.5rem]"
    >
      <div className="container-x relative z-10 flex items-center justify-center gap-2.5 py-3 text-center">
        <img src={hollyMark} alt="" aria-hidden="true" className="h-6 w-6 shrink-0 object-contain" />
        <p className="text-xs leading-relaxed sm:text-sm">
          <strong className="font-semibold text-champagne">Donderdag 24 december</strong> zijn wij vanwege de
          kerstvoorbereidingen gesloten voor de lunch.
        </p>
      </div>
    </section>
  );
}
