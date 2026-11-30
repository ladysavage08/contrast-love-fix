import { WEEKDAYS, WEEKDAY_LABELS, type StaffingDay } from "@/lib/clinicSchedule";

/**
 * Temporary "new schedule" promotion (homepage banner, county card badges,
 * county page callout). It only draws attention to the permanent staffing in
 * county_hours.staffing; it stores no schedule of its own and is independent
 * of holiday exceptions. Dates are America/New_York calendar days.
 */
export const SCHEDULE_UPDATE = {
  counties: ["lincoln", "warren"],
  effective: "2026-12-01",
  /** Last day shown; gone from the next Eastern-Time day. */
  showThrough: "2026-12-31",
} as const;

export function isScheduleUpdateActive(today: string): boolean {
  return today <= SCHEDULE_UPDATE.showThrough;
}

export function hasNewSchedule(countySlug: string, today: string): boolean {
  return isScheduleUpdateActive(today) && (SCHEDULE_UPDATE.counties as readonly string[]).includes(countySlug);
}

/** "Monday–Friday", "Monday and Wednesday", "Tuesday, Thursday and Friday". */
export function staffingDayList(staffing: StaffingDay[], pick: (d: StaffingDay) => boolean): string {
  const idx = WEEKDAYS.map((w, i) => (staffing.some((d) => d.day === w && pick(d)) ? i : -1)).filter((i) => i >= 0);
  if (idx.length === 0) return "None scheduled";
  const names = idx.map((i) => WEEKDAY_LABELS[WEEKDAYS[i]]);
  const consecutive = idx.every((v, i) => i === 0 || v === idx[i - 1] + 1);
  if (consecutive && names.length >= 3) return `${names[0]}–${names[names.length - 1]}`;
  if (names.length === 1) return names[0];
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
