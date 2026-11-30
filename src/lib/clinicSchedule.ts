/**
 * Central clinic schedule logic (fixed-location health departments only).
 *
 * Order of precedence for any county/location on a given Eastern-Time date:
 *   1. Active emergency closures
 *   2. Date-specific holiday closures or modified hours
 *   3. Regular operating hours and recurring staffing (county_hours)
 *
 * Exceptions never edit the regular hours; they only apply on their own
 * dates, so regular hours show again automatically afterwards.
 * Mobile Health Clinic visits are a separate system and are not affected.
 */

export type ExceptionKind = "closed" | "closes_early" | "modified_hours" | "reduced_call";
export type ExceptionStatus = "draft" | "published" | "archived";

export interface ScheduleException {
  id: string;
  title: string;
  kind: ExceptionKind;
  is_emergency: boolean;
  districtwide: boolean;
  county_slugs: string[];
  site_name: string | null;
  /** ISO dates (YYYY-MM-DD), inclusive. */
  start_date: string;
  end_date: string;
  open_time: string | null;
  close_time: string | null;
  public_note: string | null;
  status: ExceptionStatus;
  updated_at?: string;
  updated_by_email?: string | null;
}

export const WEEKDAYS = ["monday", "tuesday", "wednesday", "thursday", "friday"] as const;
export type Weekday = (typeof WEEKDAYS)[number];

export interface StaffingDay {
  day: Weekday;
  nursing: boolean;
  receptionist: boolean;
}

export const WEEKDAY_LABELS: Record<Weekday, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
};

export const KIND_LABELS: Record<ExceptionKind, string> = {
  closed: "Closed",
  closes_early: "Closes early",
  modified_hours: "Modified hours",
  reduced_call: "Reduced hours — call ahead",
};

export const REDUCED_CALL_TEXT = "Reduced hours — please call before visiting";

/** Today's calendar date in America/New_York as YYYY-MM-DD. */
export function todayKeyET(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

const asUtcNoon = (key: string) => new Date(`${key}T12:00:00Z`);

/** "Wednesday, December 23, 2026" — the weekday is always computed from the date. */
export function formatDateKey(key: string, opts: { year?: boolean; short?: boolean } = {}): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: opts.short ? "short" : "long",
    month: opts.short ? "short" : "long",
    day: "numeric",
    ...(opts.year === false ? {} : { year: "numeric" }),
  }).format(asUtcNoon(key));
}

export function formatExceptionDates(ex: Pick<ScheduleException, "start_date" | "end_date">, short = false): string {
  if (ex.end_date === ex.start_date) return formatDateKey(ex.start_date, { short });
  const sameYear = ex.start_date.slice(0, 4) === ex.end_date.slice(0, 4);
  return `${formatDateKey(ex.start_date, { short, year: !sameYear })} – ${formatDateKey(ex.end_date, { short })}`;
}

/** Public wording for what happens on the exception's dates. */
export function describeException(ex: Pick<ScheduleException, "kind" | "open_time" | "close_time">): string {
  const open = ex.open_time?.trim();
  const close = ex.close_time?.trim();
  switch (ex.kind) {
    case "closed":
      return "Closed";
    case "closes_early":
      return close ? `Closes at ${close}` : REDUCED_CALL_TEXT;
    case "modified_hours":
      return open && close ? `Open ${open} – ${close}` : REDUCED_CALL_TEXT;
    case "reduced_call":
    default:
      return REDUCED_CALL_TEXT;
  }
}

const norm = (v: string) => v.trim().toLowerCase();

/** True when the exception covers this county (and, when given, this location). */
export function appliesTo(ex: ScheduleException, countySlug: string, siteName?: string | null): boolean {
  const countyMatch = ex.districtwide || ex.county_slugs.some((s) => norm(s) === norm(countySlug));
  if (!countyMatch) return false;
  if (siteName && ex.site_name) return norm(siteName) === norm(ex.site_name);
  return true;
}

export type ExceptionTiming = "upcoming" | "active" | "expired";

export function exceptionTiming(ex: Pick<ScheduleException, "start_date" | "end_date">, today: string): ExceptionTiming {
  if (today > ex.end_date) return "expired";
  if (today < ex.start_date) return "upcoming";
  return "active";
}

/** Emergency first, then narrower scope, then earlier start. */
function precedence(a: ScheduleException, b: ScheduleException): number {
  if (a.is_emergency !== b.is_emergency) return a.is_emergency ? -1 : 1;
  if (!!a.site_name !== !!b.site_name) return a.site_name ? -1 : 1;
  if (a.districtwide !== b.districtwide) return a.districtwide ? 1 : -1;
  return a.start_date.localeCompare(b.start_date);
}

/**
 * The exception in force today for a county (or one of its locations),
 * or null when regular hours apply. Location-specific exceptions only count
 * when that location is asked for.
 */
export function activeException(
  exceptions: ScheduleException[],
  countySlug: string,
  today: string,
  siteName?: string | null,
): ScheduleException | null {
  const active = exceptions
    .filter((ex) => ex.status === "published")
    .filter((ex) => exceptionTiming(ex, today) === "active")
    .filter((ex) => appliesTo(ex, countySlug, siteName))
    .filter((ex) => (siteName ? true : !ex.site_name))
    .sort(precedence);
  return active[0] ?? null;
}

/** Published exceptions for a county that have not ended yet, soonest first (active emergencies lead). */
export function currentAndUpcoming(
  exceptions: ScheduleException[],
  countySlug: string,
  today: string,
): ScheduleException[] {
  return exceptions
    .filter((ex) => ex.status === "published")
    .filter((ex) => exceptionTiming(ex, today) !== "expired")
    .filter((ex) => appliesTo(ex, countySlug))
    .sort((a, b) => {
      const aEm = a.is_emergency && exceptionTiming(a, today) === "active";
      const bEm = b.is_emergency && exceptionTiming(b, today) === "active";
      if (aEm !== bEm) return aEm ? -1 : 1;
      return a.start_date.localeCompare(b.start_date) || a.end_date.localeCompare(b.end_date);
    });
}

/** Published exceptions overlapping a date range, in date order (for the district notice). */
export function exceptionsInRange(exceptions: ScheduleException[], from: string, to: string): ScheduleException[] {
  return exceptions
    .filter((ex) => ex.status === "published" && ex.end_date >= from && ex.start_date <= to)
    .sort((a, b) => a.start_date.localeCompare(b.start_date) || a.end_date.localeCompare(b.end_date) || precedence(a, b));
}

/** Plain-language availability for one weekday. Receptionist help is never described as clinical service. */
export function staffingSummary(day: Pick<StaffingDay, "nursing" | "receptionist">): string {
  if (day.nursing && day.receptionist) return "Nursing services available. Receptionist assistance available.";
  if (day.nursing) return "Nursing services available.";
  if (day.receptionist) return "Receptionist only — no nursing services.";
  return "Closed.";
}

const SHORT: Record<Weekday, string> = { monday: "Mon", tuesday: "Tue", wednesday: "Wed", thursday: "Thu", friday: "Fri" };

/** Short lines for county cards, e.g. "Nursing services: Mon, Wed". */
export function staffingShortLines(staffing: StaffingDay[]): string[] {
  const days = (pick: (d: StaffingDay) => boolean) =>
    WEEKDAYS.filter((w) => staffing.some((d) => d.day === w && pick(d))).map((w) => SHORT[w]).join(", ");
  const nursing = days((d) => d.nursing);
  const reception = days((d) => d.receptionist);
  return [
    `Nursing services: ${nursing || "none scheduled"}`,
    `Receptionist assistance: ${reception || "none scheduled"}`,
  ];
}

export function parseStaffing(value: unknown): StaffingDay[] | null {
  if (!Array.isArray(value)) return null;
  const rows = value
    .filter((v): v is StaffingDay => !!v && typeof v === "object" && WEEKDAYS.includes((v as StaffingDay).day))
    .map((v) => ({ day: v.day, nursing: v.nursing === true, receptionist: v.receptionist === true }));
  return rows.length ? WEEKDAYS.flatMap((w) => rows.filter((r) => r.day === w).slice(0, 1)) : null;
}
