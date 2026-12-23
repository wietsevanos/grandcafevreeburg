import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { isChristmasLunchClosureActive, isHolidayHoursActive } from "./holiday-hours";

describe("Aangepaste openingstijden rond de jaarwisseling", () => {
  test("de melding staat tijdens de feestdagen, op 7 december 2026", () => {
    assert.equal(isHolidayHoursActive(Date.parse("2026-12-07T12:00:00+01:00")), true);
  });

  test("de melding staat ook op nieuwjaarsdag zelf, 1 januari 2027", () => {
    assert.equal(isHolidayHoursActive(Date.parse("2027-01-01T10:00:00+01:00")), true);
    assert.equal(isHolidayHoursActive(Date.parse("2027-01-01T23:59:00+01:00")), true);
  });

  test("de melding is weg zodra 1 januari 2027 voorbij is", () => {
    assert.equal(isHolidayHoursActive(Date.parse("2027-01-02T00:00:00+01:00")), false);
    assert.equal(isHolidayHoursActive(Date.parse("2027-02-01T12:00:00+01:00")), false);
  });

  test("de melding staat nog niet vóór de feestdagen", () => {
    assert.equal(isHolidayHoursActive(Date.parse("2026-11-30T23:00:00+01:00")), false);
  });
});

describe("Lunchsluiting op 24 december", () => {
  test("de melding is direct zichtbaar en blijft op 24 december staan", () => {
    assert.equal(isChristmasLunchClosureActive(Date.parse("2026-12-23T13:56:00+01:00")), true);
    assert.equal(isChristmasLunchClosureActive(Date.parse("2026-12-24T23:59:59+01:00")), true);
  });

  test("de melding verdwijnt op 25 december om 00:00 Nederlandse tijd", () => {
    assert.equal(isChristmasLunchClosureActive(Date.parse("2026-12-25T00:00:00+01:00")), false);
    assert.equal(isChristmasLunchClosureActive(Date.parse("2026-12-25T12:00:00+01:00")), false);
  });
});
