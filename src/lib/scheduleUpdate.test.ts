import { describe, expect, it } from "vitest";
import { todayKeyET, type StaffingDay } from "@/lib/clinicSchedule";
import { hasNewSchedule, isScheduleUpdateActive, staffingDayList } from "@/lib/scheduleUpdate";

const day = (d: StaffingDay["day"], nursing: boolean, receptionist = true): StaffingDay => ({ day: d, nursing, receptionist });
const lincoln = [day("monday", false), day("tuesday", true), day("wednesday", false), day("thursday", true), day("friday", true)];
const warren = [day("monday", true), day("tuesday", false), day("wednesday", true), day("thursday", false)];

describe("new schedule promotion", () => {
  it("shows through December 31, 2026 and is gone on January 1, 2027 Eastern Time", () => {
    expect(isScheduleUpdateActive(todayKeyET(new Date("2027-01-01T04:59:00Z")))).toBe(true); // 11:59 PM ET Dec 31
    expect(isScheduleUpdateActive(todayKeyET(new Date("2027-01-01T05:00:00Z")))).toBe(false); // midnight ET Jan 1
  });

  it("badges only Lincoln and Warren", () => {
    expect(hasNewSchedule("lincoln", "2026-12-15")).toBe(true);
    expect(hasNewSchedule("warren", "2026-12-15")).toBe(true);
    expect(hasNewSchedule("burke", "2026-12-15")).toBe(false);
    expect(hasNewSchedule("warren", "2027-01-01")).toBe(false);
  });

  it("words the nursing and receptionist days from the stored schedule", () => {
    expect(staffingDayList(lincoln, (d) => d.nursing)).toBe("Tuesday, Thursday and Friday");
    expect(staffingDayList(lincoln, (d) => d.receptionist)).toBe("Monday–Friday");
    expect(staffingDayList(warren, (d) => d.nursing)).toBe("Monday and Wednesday");
    expect(staffingDayList(warren, (d) => d.receptionist)).toBe("Monday–Thursday");
  });
});
