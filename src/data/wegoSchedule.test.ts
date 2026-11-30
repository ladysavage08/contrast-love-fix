import { describe, expect, it } from "vitest";
import {
  hasUpcomingVisit,
  noUpcomingVisitsMessage,
  splitByCompletion,
  type ScheduleEntry,
} from "./wegoSchedule";

// Eastern Standard Time is UTC-5 in December.
const et = (iso: string) => new Date(`${iso}-05:00`);

const burke: ScheduleEntry = { date: "2026-12-01", type: "clinic", county: "Burke", time: "9:00 AM – 12:00 PM" };
const jenkins: ScheduleEntry = { date: "2026-12-01", type: "clinic", county: "Jenkins", time: "1:00 PM – 4:00 PM" };
const columbia: ScheduleEntry = { date: "2026-12-10", type: "clinic", county: "Columbia", time: "9:00 AM – 12:00 PM" };
const holiday: ScheduleEntry = { date: "2026-12-24", type: "holiday" };
const november: ScheduleEntry = { date: "2026-11-19", type: "clinic", county: "Screven", time: "9:00 AM – 12:00 PM" };
const all = [columbia, holiday, jenkins, november, burke];

describe("Mobile Health Clinic upcoming visits", () => {
  it("keeps a visit upcoming until its end time in Eastern Time, then moves it to completed", () => {
    const during = splitByCompletion(all, et("2026-12-01T11:59:00"));
    expect(during.upcoming.map((e) => e.county)).toContain("Burke");

    const after = splitByCompletion(all, et("2026-12-01T12:01:00"));
    expect(after.completed.map((e) => e.county)).toEqual(["Screven", "Burke"]);
    expect(after.upcoming.map((e) => e.county ?? e.type)).toEqual(["Jenkins", "Columbia", "holiday"]);
  });

  it("never lists expired November visits as upcoming", () => {
    const { upcoming } = splitByCompletion(all, et("2026-11-30T10:00:00"));
    expect(upcoming).not.toContain(november);
  });

  it("shows the no-more-visits notice once the final December visit ends", () => {
    const before = splitByCompletion(all, et("2026-12-10T11:30:00"));
    expect(hasUpcomingVisit(before.upcoming)).toBe(true);

    const after = splitByCompletion(all, et("2026-12-10T12:01:00"));
    expect(hasUpcomingVisit(after.upcoming)).toBe(false);
    expect(noUpcomingVisitsMessage("December")).toBe(
      "No additional Mobile Health Clinic visits are currently scheduled for December. Please check back for the next schedule.",
    );
  });

  it("does not count canceled visits as upcoming visits", () => {
    expect(hasUpcomingVisit([columbia], () => true)).toBe(false);
  });
});
