import { useEffect, useState } from "react";

/**
 * Aangepaste openingstijden rond de jaarwisseling:
 * 27 en 31 december 2026 gesloten, 1 januari 2027 vanaf 16.00 uur.
 * De melding staat tijdens de feestdagen en verdwijnt vanzelf zodra
 * 1 januari 2027 voorbij is (Europe/Amsterdam, wintertijd UTC+1).
 */
export const HOLIDAY_HOURS_START = Date.parse("2026-12-01T00:00:00+01:00");
export const HOLIDAY_HOURS_END = Date.parse("2027-01-02T00:00:00+01:00");

export function isHolidayHoursActive(now: number = Date.now()) {
  return now >= HOLIDAY_HOURS_START && now < HOLIDAY_HOURS_END;
}

/** Herberekent zichzelf op het moment van start/einde, ook in een open sessie. */
export function useHolidayHoursActive() {
  const [active, setActive] = useState(() => isHolidayHoursActive());
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const now = Date.now();
      setActive(isHolidayHoursActive(now));
      const next =
        now < HOLIDAY_HOURS_START ? HOLIDAY_HOURS_START : now < HOLIDAY_HOURS_END ? HOLIDAY_HOURS_END : 0;
      if (next) t = setTimeout(tick, Math.min(next - now + 50, 60_000));
    };
    tick();
    const onVis = () => document.visibilityState === "visible" && setActive(isHolidayHoursActive());
    document.addEventListener("visibilitychange", onVis);
    return () => {
      clearTimeout(t);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);
  return active;
}
