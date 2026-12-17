import { describe, expect, it } from "vitest";
import {
  castingDateLabel,
  episodeLabel,
  eventDateLabel,
  eventMonthDayLabel,
  registrationWindowLabel,
  registrationWindowSentence,
} from "./date-labels";

const WINDOW = {
  registration_opens_at: "2026-11-25T00:00:00+01:00",
  registration_closes_at: "2026-12-02T23:59:59+01:00",
};

describe("registrationWindowLabel", () => {
  it("garde l'année une seule fois quand la fenêtre tient sur la même année", () => {
    expect(registrationWindowLabel(WINDOW)).toMatch(
      /^25 nov\. → 2 déc\. 2026$/,
    );
  });

  it("répète l'année quand la fenêtre franchit le 31 décembre", () => {
    expect(
      registrationWindowLabel({
        registration_opens_at: "2026-12-28T00:00:00+01:00",
        registration_closes_at: "2027-01-04T23:59:59+01:00",
      }),
    ).toMatch(/^28 déc\. 2026 → 4 janv\. 2027$/);
  });
});

describe("registrationWindowSentence", () => {
  it("donne les bornes à la seconde près, en heures de Douala", () => {
    expect(registrationWindowSentence(WINDOW)).toBe(
      "du 25/11/2026 à 00 h 00 au 02/12/2026 à 23 h 59",
    );
  });

  it("ne bascule pas à la veille quand la clôture est minuit moins une", () => {
    expect(
      registrationWindowSentence({
        registration_opens_at: "2026-11-25T00:00:00+01:00",
        registration_closes_at: "2026-12-02T22:59:59.000Z",
      }),
    ).toBe("du 25/11/2026 à 00 h 00 au 02/12/2026 à 23 h 59");
  });
});

describe("castingDateLabel", () => {
  it("lit une date calendaire sans heure au jour voulu", () => {
    expect(castingDateLabel("2026-12-03")).toMatch(/^3 déc\. 2026$/);
  });
});

describe("eventDateLabel", () => {
  it("rend la date d'émission à son jour de Douala", () => {
    expect(eventDateLabel("2026-12-19T19:00:00+01:00")).toMatch(
      /^19 déc\. 2026$/,
    );
  });

  it("ne décale pas d'un jour une écriture UTC en fin de soirée", () => {
    expect(eventDateLabel("2026-12-12T23:00:00.000Z")).toMatch(
      /^13 déc\. 2026$/,
    );
  });
});

describe("eventMonthDayLabel", () => {
  it("donne le jour et le mois long pour le bandeau défilant", () => {
    expect(eventMonthDayLabel("2026-12-12T18:00:00+01:00")).toBe("12 décembre");
  });
});

describe("episodeLabel", () => {
  it("donne le jour et l'heure de Douala d'une émission", () => {
    expect(episodeLabel("2026-12-27T15:00:00+01:00")).toBe(
      "27 déc. 2026 à 15 h 00",
    );
  });

  it("ne décale ni le jour ni l'heure d'une écriture UTC", () => {
    expect(episodeLabel("2027-01-06T17:00:00.000Z")).toBe(
      "6 janv. 2027 à 18 h 00",
    );
  });
});
