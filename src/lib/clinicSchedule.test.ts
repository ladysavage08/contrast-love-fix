import { describe, expect, it } from "vitest";
import {
  activeException,
  currentAndUpcoming,
  describeException,
  formatDateKey,
  formatExceptionDates,
  staffingSummary,
  todayKeyET,
  type ScheduleException,
} from "./clinicSchedule";

const ex = (o: Partial<ScheduleException>): ScheduleException => ({
  id: Math.random().toString(36),
  title: "",
  kind: "closed",
  is_emergency: false,
  districtwide: false,
  county_slugs: [],
  site_name: null,
  start_date: "2026-12-24",
  end_date: "2026-12-24",
  open_time: null,
  close_time: null,
  public_note: null,
  status: "published",
  ...o,
});

const december: ScheduleException[] = [
  ex({ county_slugs: ["jefferson"], start_date: "2026-12-15", end_date: "2026-12-15" }),
  ex({ kind: "closes_early", close_time: "noon", county_slugs: ["lincoln", "richmond"], start_date: "2026-12-23", end_date: "2026-12-23" }),
  ex({ kind: "reduced_call", county_slugs: ["warren", "jefferson", "screven"], start_date: "2026-12-23", end_date: "2026-12-23" }),
  ex({ districtwide: true, start_date: "2026-12-24", end_date: "2026-12-25" }),
  ex({ kind: "modified_hours", open_time: "8:00 AM", close_time: "noon", county_slugs: ["wilkes"], start_date: "2026-12-29", end_date: "2026-12-30" }),
  ex({ county_slugs: ["warren"], start_date: "2026-12-30", end_date: "2026-12-30" }),
];

describe("weekdays always come from the calendar date", () => {
  it.each([
    ["2026-12-01", "Tuesday, December 1, 2026"],
    ["2026-12-15", "Tuesday, December 15, 2026"],
    ["2026-12-22", "Tuesday, December 22, 2026"],
    ["2026-12-23", "Wednesday, December 23, 2026"],
    ["2026-12-24", "Thursday, December 24, 2026"],
    ["2026-12-25", "Friday, December 25, 2026"],
    ["2026-12-28", "Monday, December 28, 2026"],
    ["2026-12-29", "Tuesday, December 29, 2026"],
    ["2026-12-30", "Wednesday, December 30, 2026"],
    ["2026-12-31", "Thursday, December 31, 2026"],
    ["2027-01-01", "Friday, January 1, 2027"],
  ])("%s is %s", (key, label) => expect(formatDateKey(key)).toBe(label));

  it("formats a consecutive range", () => {
    expect(formatExceptionDates({ start_date: "2026-12-24", end_date: "2026-12-25" })).toBe(
      "Thursday, December 24 – Friday, December 25, 2026",
    );
  });
});

describe("Eastern Time date transitions", () => {
  it("is still Dec 23 at 11:59 PM Eastern and Dec 24 one minute later", () => {
    expect(todayKeyET(new Date("2026-12-24T04:59:00Z"))).toBe("2026-12-23");
    expect(todayKeyET(new Date("2026-12-24T05:00:00Z"))).toBe("2026-12-24");
  });
});

describe("holiday exceptions override regular hours only on their dates", () => {
  it("Lincoln closes at noon on Dec 23", () => {
    const a = activeException(december, "lincoln", "2026-12-23");
    expect(a && describeException(a)).toBe("Closes at noon");
  });
  it("all locations are closed Dec 24 and 25", () => {
    for (const day of ["2026-12-24", "2026-12-25"]) {
      expect(describeException(activeException(december, "burke", day)!)).toBe("Closed");
    }
  });
  it("regular hours are restored the day after an exception", () => {
    expect(activeException(december, "jefferson", "2026-12-16")).toBeNull();
    expect(activeException(december, "lincoln", "2026-12-26")).toBeNull();
  });
  it("Wilkes is open 8 AM to noon on Dec 29 and 30", () => {
    expect(describeException(activeException(december, "wilkes", "2026-12-30")!)).toBe("Open 8:00 AM – noon");
  });
  it("unconfirmed four-hour closures never show specific times", () => {
    for (const county of ["warren", "jefferson", "screven"]) {
      expect(describeException(activeException(december, county, "2026-12-23")!)).toBe(
        "Reduced hours — please call before visiting",
      );
    }
  });
});

describe("automatic expiration", () => {
  it("drops each notice after its date and keeps later ones", () => {
    expect(currentAndUpcoming(december, "jefferson", "2026-12-15").map((e) => e.start_date)).toEqual([
      "2026-12-15", "2026-12-23", "2026-12-24",
    ]);
    expect(currentAndUpcoming(december, "jefferson", "2026-12-16").map((e) => e.start_date)).toEqual([
      "2026-12-23", "2026-12-24",
    ]);
    expect(currentAndUpcoming(december, "jefferson", "2026-12-26")).toEqual([]);
  });
  it("ignores drafts and archived notices", () => {
    const list = [ex({ districtwide: true, status: "draft" }), ex({ districtwide: true, status: "archived" })];
    expect(activeException(list, "burke", "2026-12-24")).toBeNull();
    expect(currentAndUpcoming(list, "burke", "2026-12-01")).toEqual([]);
  });
});

describe("order of precedence", () => {
  it("an active emergency closure wins over a holiday change", () => {
    const list = [
      ex({ kind: "closes_early", close_time: "noon", county_slugs: ["burke"], start_date: "2026-12-31", end_date: "2026-12-31" }),
      ex({ is_emergency: true, county_slugs: ["burke"], start_date: "2026-12-31", end_date: "2026-12-31" }),
    ];
    const a = activeException(list, "burke", "2026-12-31")!;
    expect(a.is_emergency).toBe(true);
    expect(describeException(a)).toBe("Closed");
  });
  it("a location-specific exception applies only to that location", () => {
    const list = [ex({ county_slugs: ["richmond"], site_name: "TB Control Clinic" })];
    expect(activeException(list, "richmond", "2026-12-24")).toBeNull();
    expect(activeException(list, "richmond", "2026-12-24", "Laney Walker Clinic")).toBeNull();
    expect(activeException(list, "richmond", "2026-12-24", "TB Control Clinic")).not.toBeNull();
  });
});

describe("staffing wording", () => {
  it("never presents receptionist help as nursing service", () => {
    expect(staffingSummary({ nursing: false, receptionist: true })).toBe("Receptionist only — no nursing services.");
    expect(staffingSummary({ nursing: true, receptionist: true })).toBe(
      "Nursing services available. Receptionist assistance available.",
    );
    expect(staffingSummary({ nursing: false, receptionist: false })).toBe("Closed.");
  });
});
