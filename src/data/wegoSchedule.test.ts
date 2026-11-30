import { describe, expect, it } from "vitest";
import december from "./wegoDecember2026.json";
import { compareScheduleEntries, isUpcomingMobileVisit, formatLongDate, type ScheduleEntry } from "./wegoSchedule";

const posts = december.map((entry) => ({
  category: "Mobile Clinic", event_date: entry.date, event_end_date: null,
  event_time: entry.time, cancelled: false,
}));

describe("confirmed December mobile visits", () => {
  it("has exactly 11 visits, with no generated stops after December 10", () => {
    expect(posts.filter((p) => isUpcomingMobileVisit(p, new Date("2026-11-30T15:00:00Z")))).toHaveLength(11);
    expect(december.map((e) => e.date)).toEqual([
      "2026-12-01", "2026-12-01", "2026-12-02", "2026-12-02", "2026-12-03", "2026-12-03",
      "2026-12-08", "2026-12-08", "2026-12-09", "2026-12-09", "2026-12-10",
    ]);
  });
  it.each([
    ["2026-12-01", "Tuesday, December 1"], ["2026-12-02", "Wednesday, December 2"],
    ["2026-12-03", "Thursday, December 3"], ["2026-12-08", "Tuesday, December 8"],
    ["2026-12-09", "Wednesday, December 9"], ["2026-12-10", "Thursday, December 10"],
  ])("matches the confirmed weekday for %s", (date, label) => {
    expect(formatLongDate(date)).toBe(label);
  });
  it("orders morning visits before afternoon visits on the same date", () => {
    expect(([...december].reverse() as ScheduleEntry[]).sort(compareScheduleEntries).map((e) => e.county))
      .toEqual(["Burke", "Jenkins", "Warren", "Glascock", "Taliaferro", "McDuffie", "Emanuel", "Jefferson", "Wilkes", "Lincoln", "Columbia"]);
  });
  it("removes Burke after noon Eastern while retaining Jenkins", () => {
    const now = new Date("2026-12-01T17:01:00Z");
    expect(isUpcomingMobileVisit(posts[0], now)).toBe(false);
    expect(isUpcomingMobileVisit(posts[1], now)).toBe(true);
  });
  it("has no remaining visits after the final December stop ends", () => {
    expect(posts.filter((p) => isUpcomingMobileVisit(p, new Date("2026-12-10T17:01:00Z")))).toHaveLength(0);
  });
  it("never substitutes publication dates or includes fixed-location events", () => {
    expect(isUpcomingMobileVisit({ ...posts[0], event_date: null })).toBe(false);
    expect(isUpcomingMobileVisit({ ...posts[0], category: "Health Department" })).toBe(false);
    expect(isUpcomingMobileVisit({ ...posts[0], cancelled: true })).toBe(false);
    expect(isUpcomingMobileVisit({ ...posts[0], category: "Mobile Clinic - Holiday" })).toBe(false);
  });
  it("retains the supplied McDuffie, Emanuel, and Jefferson venues and addresses", () => {
    expect(december[5]).toMatchObject({ location: "Dearing Community Center", address: "4616 Augusta Hwy., Dearing, GA" });
    expect(december[6]).toMatchObject({ location: "Garfield City Hall", address: "304 Monroe St., Garfield, GA" });
    expect(december[7]).toMatchObject({ location: "Parking lot across from Jet at Bartow Cafe", address: "5200 US-319, Bartow, GA 30413" });
  });
});