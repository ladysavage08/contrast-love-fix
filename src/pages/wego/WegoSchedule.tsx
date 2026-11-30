import { useEffect, useMemo, useState } from "react";
import {
  Phone,
  MapPin,
  ExternalLink,
  Clock,
  AlertCircle,
  Download,
  Printer,
  LayoutGrid,
  Table as TableIcon,
  Filter,
} from "lucide-react";
import WegoLayout from "@/components/wego/WegoLayout";
import ManagedLink from "@/components/ManagedLink";
import { easternNow } from "@/lib/eventOccurrences";
import {
  entryTypeLabel,
  formatLongDate,
  groupByDate,
  hasUpcomingVisit,
  noUpcomingVisitsMessage,
  splitByCompletion,
  type ScheduleEntry,
  type ScheduleEntryType,
} from "@/data/wegoSchedule";
import { useEvents, type Post } from "@/hooks/usePosts";

/**
 * WeGo Schedule page.
 *
 * Pulls Mobile Health Clinic stops live from the database (posts table,
 * category "Mobile Clinic") so admin edits, cancellations, and new stops
 * appear here without a redeploy.
 */

const TYPE_BADGE: Record<ScheduleEntryType, string> = {
  clinic: "bg-brand text-brand-foreground",
  maintenance: "bg-muted text-foreground border border-border",
  training: "bg-accent-gold text-accent-gold-foreground",
  tbd: "border border-dashed border-border bg-background text-muted-foreground",
  special: "bg-accent-gold text-accent-gold-foreground",
  holiday: "bg-muted text-foreground border border-border",
};

const PDF_HREF = "/wego-december-2026-schedule.pdf";

/** Build a Google Maps search URL for a venue + address. */
const mapsHref = (entry: ScheduleEntry) => {
  const q = [entry.location, entry.address].filter(Boolean).join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
};

const isPublic = (e: ScheduleEntry) =>
  e.type === "clinic" || e.type === "special" || e.type === "tbd";

const hasDirections = (e: ScheduleEntry) =>
  (e.type === "clinic" || e.type === "special") &&
  Boolean(e.address) &&
  !`${e.location ?? ""} ${e.address ?? ""}`.toLowerCase().includes("pending confirmation");

/** Map a Post (database event) into the ScheduleEntry shape this page renders. */
function postToEntry(p: Post): ScheduleEntry | null {
  const date = (p.event_date ?? p.published_at ?? "").slice(0, 10);
  if (!date) return null;
  const cat = (p.category ?? "").toLowerCase();
  // Try new title format ("Burke County Mobile Clinic – June 2, 2026") first,
  // then fall back to the legacy format ("Mobile Health Clinic — Burke County").
  const newFmt = p.title.match(/^\s*([A-Za-z.\s]+?)\s+County\b/i);
  const oldFmt = p.title.match(/—\s*(.+?)\s+County/i);
  const county = (newFmt?.[1] ?? oldFmt?.[1])?.trim();
  // Split location into venue + address if formatted "Venue — address"
  let location: string | undefined;
  let address: string | undefined;
  if (p.event_location) {
    const parts = p.event_location.split(/\s+—\s+/);
    location = parts[0]?.trim();
    address = parts[1]?.trim();
  }
  const type: ScheduleEntryType = cat.includes("holiday")
    ? "holiday"
    : cat.includes("maintenance")
    ? "maintenance"
    : cat.includes("training")
      ? "training"
      : cat.includes("tbd")
        ? "tbd"
        : cat.includes("special")
          ? "special"
          : "clinic";
  return {
    date,
    type,
    county,
    time: p.event_time ?? undefined,
    location,
    address,
  };
}

type ViewMode = "cards" | "table";

const WegoSchedule = () => {
  // Re-check the clock every minute so a visit leaves the upcoming list as
  // soon as its end time (Eastern) passes, without a page refresh.
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  const todayKey = easternNow(now).key;
  // includeCancelled: true so canceled stops stay listed with a "Canceled"
  // label instead of silently disappearing from the schedule.
  const { data: events = [], isLoading, isError } = useEvents({
    upcomingOnly: false,
    includeCancelled: true,
  });

  // Build the entry list from live database events (Mobile Clinic category).
  // Show entries from the current month onward (or just current month).
  const { entries, monthLabel, cancelledKeys, noteByKey } = useMemo(() => {
    // Show two months at a time: the current month + the next month, so
    // visitors don't have to wait for the next month to roll over to see
    // upcoming stops (e.g. on May 25 a June 25 stop is visible).
    const currentMonthPrefix = todayKey.slice(0, 7); // YYYY-MM
    const [cy, cm] = currentMonthPrefix.split("-").map(Number);
    const nextDt = new Date(cy, cm, 1); // cm is 1-12 → month index = cm → next month
    const nextMonthPrefix = `${nextDt.getFullYear()}-${String(nextDt.getMonth() + 1).padStart(2, "0")}`;
    const allowedPrefixes = [currentMonthPrefix, nextMonthPrefix];

    const cancelled = new Set<string>();
    const notes = new Map<string, string>();
    const list: ScheduleEntry[] = [];

    for (const p of events) {
      const cat = (p.category ?? "").toLowerCase();
      if (!cat.includes("mobile") && !cat.includes("clinic") && !cat.includes("special")) {
        continue;
      }
      const entry = postToEntry(p);
      if (!entry) continue;
      if (!allowedPrefixes.some((pref) => entry.date.startsWith(pref))) continue;
      list.push(entry);
      const key = `${entry.date}|${entry.county ?? ""}|${entry.time ?? ""}`;
      if (p.cancelled) {
        cancelled.add(key);
        if (p.cancellation_note) notes.set(key, p.cancellation_note);
      }
    }

    const fmt = (prefix: string) =>
      new Date(`${prefix}-01T00:00:00`).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      });
    const monthLabel = `${fmt(currentMonthPrefix)} – ${fmt(nextMonthPrefix)}`;
    return { entries: list, monthLabel, cancelledKeys: cancelled, noteByKey: notes };
  }, [events, todayKey]);

  const [view, setView] = useState<ViewMode>("cards");
  const [county, setCounty] = useState<string>("all");

  const counties = useMemo(() => {
    const set = new Set<string>();
    for (const e of entries) {
      if (isPublic(e) && e.county) set.add(e.county);
    }
    return Array.from(set).sort();
  }, [entries]);

  const filtered = useMemo(() => {
    if (county === "all") return entries;
    return entries.filter((e) => isPublic(e) && e.county === county);
  }, [entries, county]);

  const entryKey = (e: ScheduleEntry) =>
    `${e.date}|${e.county ?? ""}|${e.time ?? ""}`;
  const isEntryCancelled = (e: ScheduleEntry) =>
    cancelledKeys.has(entryKey(e));

  // Visits whose end time has passed move out of the upcoming list and into
  // the collapsed "Completed visits" history below.
  const { upcoming, completed } = useMemo(
    () => splitByCompletion(filtered, now),
    [filtered, now],
  );
  const hasVisitsAhead = hasUpcomingVisit(upcoming, isEntryCancelled);
  const currentMonthName = new Date(`${todayKey.slice(0, 7)}-01T00:00:00`).toLocaleDateString(
    "en-US",
    { month: "long" },
  );

  const grouped = useMemo(() => groupByDate(upcoming), [upcoming]);

  const tableRows = useMemo(
    () =>
      upcoming
        .filter((e) => (county === "all" ? true : isPublic(e)))
        .sort((a, b) => a.date.localeCompare(b.date)),
    [upcoming, county],
  );

  return (
    <WegoLayout breadcrumb={[{ label: "Schedule" }]}>
      <div className="container py-10 pb-32">
        <header className="mb-8 max-w-3xl">
          <h1 className="text-3xl font-bold md:text-4xl">
            Mobile Health Clinic Schedule
          </h1>
          <div aria-hidden="true" className="mt-3 h-1 w-20 bg-accent-gold" />
          <p className="mt-2 text-sm text-muted-foreground">Updated November 30, 2026</p>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            Dates, times, and locations may change. Please call ahead to
            confirm a stop before traveling.
          </p>
          <a
            href="https://www.surveymonkey.com/r/XZX52RD"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded bg-brand px-4 py-2.5 text-sm font-semibold text-brand-foreground hover:bg-brand-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto"
          >
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            Request a Mobile Unit Visit
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </header>

        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <section aria-labelledby="month-heading">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 id="month-heading" className="text-2xl font-semibold">
                Schedule
              </h2>
              <p className="text-sm text-muted-foreground">Subject to change</p>
            </div>

            <div
              role="note"
              aria-labelledby="month-notes-heading"
              className="mt-4 rounded-lg border-l-4 border-primary bg-muted/40 p-4"
            >
              <h3 id="month-notes-heading" className="text-base font-semibold">
                December 2026 Schedule Notes
              </h3>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-relaxed">
                <li>
                  <strong>Wednesday, December 23</strong> — The Mobile Unit
                  closes at 12:00 noon.
                </li>
                <li>
                  <strong>Thursday, December 24 &amp; Friday, December 25</strong>{" "}
                  — Holiday: no Mobile Unit services.
                </li>
                <li>
                  <strong>Thursday, December 31</strong> — The Mobile Unit
                  closes at 12:00 noon.
                </li>
                <li>
                  <strong>Friday, January 1, 2027</strong> — Holiday: no Mobile
                  Unit services.
                </li>
              </ul>
            </div>


            <div
              role="note"
              className="mt-4 flex items-start gap-3 rounded-lg border-l-4 border-accent-gold bg-muted/40 p-4"
            >
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-foreground">
                <strong>For updates or questions, call </strong>
                <a
                  href="tel:18778849346"
                  className="font-semibold text-primary underline-offset-2 hover:underline focus-visible:underline"
                >
                  1-877-884-WEGO (9346)
                </a>
                . The schedule below is updated live as new community stops are
                confirmed.
              </p>
            </div>

            {/* Loading / error states */}
            {isLoading && (
              <p
                role="status"
                aria-live="polite"
                className="mt-6 rounded-lg border border-dashed border-border bg-muted/40 p-6 text-center text-sm text-muted-foreground"
              >
                Loading the latest schedule…
              </p>
            )}
            {isError && (
              <p
                role="alert"
                className="mt-6 rounded-lg border border-destructive/40 bg-destructive/10 p-6 text-center text-sm text-destructive"
              >
                We couldn&apos;t load the latest schedule. Please refresh, or
                call 1-877-884-WEGO for current stops.
              </p>
            )}

            {/* Toolbar */}
            {!isLoading && !isError && (
              <div
                className="mt-6 flex flex-col gap-3 rounded-lg border border-border bg-card p-3 print:hidden sm:flex-row sm:items-center sm:justify-between"
                role="toolbar"
                aria-label="Schedule controls"
              >
                <div className="flex flex-1 flex-wrap items-center gap-2">
                  <label
                    htmlFor="county-filter"
                    className="inline-flex items-center gap-1 text-sm font-medium text-foreground"
                  >
                    <Filter className="h-4 w-4 text-primary" aria-hidden="true" />
                    Filter by county
                  </label>
                  <select
                    id="county-filter"
                    value={county}
                    onChange={(e) => setCounty(e.target.value)}
                    className="min-h-[40px] flex-1 rounded border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:flex-none"
                  >
                    <option value="all">All counties</option>
                    {counties.map((c) => (
                      <option key={c} value={c}>
                        {c} County
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div
                    className="inline-flex rounded border border-border"
                    role="group"
                    aria-label="View mode"
                  >
                    <button
                      type="button"
                      onClick={() => setView("cards")}
                      aria-pressed={view === "cards"}
                      className={`inline-flex min-h-[40px] items-center gap-1 rounded-l px-3 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                        view === "cards"
                          ? "bg-brand text-brand-foreground"
                          : "bg-background text-primary hover:bg-muted"
                      }`}
                    >
                      <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                      Cards
                    </button>
                    <button
                      type="button"
                      onClick={() => setView("table")}
                      aria-pressed={view === "table"}
                      className={`inline-flex min-h-[40px] items-center gap-1 rounded-r px-3 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                        view === "table"
                          ? "bg-brand text-brand-foreground"
                          : "bg-background text-primary hover:bg-muted"
                      }`}
                    >
                      <TableIcon className="h-4 w-4" aria-hidden="true" />
                      Table
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex min-h-[40px] items-center gap-1 rounded border border-primary px-3 py-2 text-sm font-semibold text-primary hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    Print
                  </button>

                  <a
                    href={PDF_HREF}
                    download
                    className="inline-flex min-h-[40px] items-center gap-1 rounded border border-primary px-3 py-2 text-sm font-semibold text-primary hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download December PDF
                  </a>
                </div>
              </div>
            )}

            {!isLoading && !isError && !hasVisitsAhead && (
              <p
                role="status"
                className="mt-6 rounded-lg border border-dashed border-border bg-muted/40 p-6 text-center text-sm text-foreground"
              >
                {county === "all"
                  ? noUpcomingVisitsMessage(currentMonthName)
                  : "No upcoming stops are scheduled for this county. Try another county or call 1-877-884-WEGO."}
              </p>
            )}

            {/* Cards view */}
            {!isLoading && view === "cards" && grouped.length > 0 && (
              <ol
                className="mt-6 grid gap-4 sm:grid-cols-2"
                aria-label={`${monthLabel} clinic stops by date`}
              >
                {grouped.map(({ date, entries: dayEntries }) => {
                  const dayCancelled = dayEntries.every(isEntryCancelled);
                  return (
                    <li
                      key={date}
                      className={`flex h-full flex-col rounded-lg border border-t-[3px] border-border bg-card p-5 shadow-sm ${dayCancelled ? "border-t-destructive" : "border-t-accent-gold"}`}
                    >
                      <h3
                        className={`text-sm font-bold uppercase tracking-wide ${dayCancelled ? "text-destructive line-through decoration-destructive/70 decoration-2" : "text-primary"}`}
                      >
                        <time dateTime={date}>
                          {formatLongDate(date)}
                          {dayCancelled ? " — Cancelled" : ""}
                        </time>
                      </h3>
                      <ul className="mt-4 space-y-4">
                        {dayEntries.map((entry, i) => {
                          const cancelled = isEntryCancelled(entry);
                          const note = noteByKey.get(entryKey(entry));
                          return (
                            <div key={`${entry.date}-${i}`}>
                              <EntryRow entry={entry} cancelled={cancelled} />
                              {cancelled && note && (
                                <p className="mt-2 text-xs italic text-destructive">
                                  Reason: {note}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </ul>
                    </li>
                  );
                })}
              </ol>
            )}

            {/* Table view */}
            {!isLoading && view === "table" && tableRows.length > 0 && (
              <div className="mt-6 overflow-x-auto rounded-lg border border-border">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <caption className="sr-only">
                    {monthLabel} Mobile Health Clinic schedule
                  </caption>
                  <thead className="bg-muted/60 text-xs uppercase tracking-wide text-foreground">
                    <tr>
                      <th scope="col" className="px-3 py-3">Date</th>
                      <th scope="col" className="px-3 py-3">County</th>
                      <th scope="col" className="px-3 py-3">Time</th>
                      <th scope="col" className="px-3 py-3">Location</th>
                      <th scope="col" className="px-3 py-3">Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableRows.map((entry, i) => {
                      const cancelled = isEntryCancelled(entry);
                      return (
                        <tr
                          key={`${entry.date}-${i}`}
                          className={`border-t border-border ${
                            cancelled ? "line-through decoration-destructive/70 decoration-2" : ""
                          } ${isPublic(entry) ? "" : "bg-muted/30 text-muted-foreground"}`}
                        >
                          <td className="px-3 py-3 align-top">
                            <time dateTime={entry.date} className="font-medium text-foreground">
                              {formatLongDate(entry.date)}
                            </time>
                            {cancelled && (
                              <span className="ml-2 inline-flex items-center rounded bg-destructive px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-destructive-foreground no-underline">
                                Cancelled
                              </span>
                            )}
                          </td>
                          <td className="px-3 py-3 align-top font-semibold">
                            {entry.county ? `${entry.county} County` : "—"}
                          </td>
                          <td className="px-3 py-3 align-top">{entry.time ?? "—"}</td>
                          <td className="px-3 py-3 align-top">
                            {entry.location || entry.address ? (
                              <>
                                {entry.location && (
                                  <span className="block font-medium text-foreground">
                                    {entry.location}
                                  </span>
                                )}
                                {entry.address && (
                                  <address className="not-italic text-muted-foreground">
                                    {entry.address}
                                  </address>
                                )}
                                {hasDirections(entry) && (
                                  <a
                                    href={mapsHref(entry)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-1 inline-block text-xs font-semibold text-primary underline-offset-2 hover:underline focus-visible:underline"
                                  >
                                    Get directions
                                  </a>
                                )}
                              </>
                            ) : (
                              "—"
                            )}
                          </td>
                          <td className="px-3 py-3 align-top">
                            <span
                              className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-semibold uppercase tracking-wide ${TYPE_BADGE[entry.type]}`}
                            >
                              {entryTypeLabel(entry.type)}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Completed visits stay on record here instead of the upcoming list. */}
            {!isLoading && !isError && completed.length > 0 && (
              <details className="mt-6 rounded-lg border border-border bg-card p-4 print:hidden">
                <summary className="cursor-pointer text-sm font-semibold text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                  Completed visits ({completed.length})
                </summary>
                <ul className="mt-3 divide-y divide-border text-sm">
                  {completed.map((entry, i) => (
                    <li key={`${entry.date}-done-${i}`} className="py-2 text-muted-foreground">
                      <time dateTime={entry.date} className="font-medium text-foreground">
                        {formatLongDate(entry.date)}
                      </time>
                      {" — "}
                      {entry.county ? `${entry.county} County` : entryTypeLabel(entry.type)}
                      {entry.time ? `, ${entry.time}` : ""}
                      {entry.location ? `, ${entry.location}` : ""}
                      {isEntryCancelled(entry) ? " (Canceled)" : ""}
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </section>

          <aside aria-label="Sidebar" className="space-y-6 print:hidden">
            <section
              aria-labelledby="call-heading"
              className="rounded-lg border border-border p-5"
            >
              <h2 id="call-heading" className="text-xl font-semibold">
                Need the Latest Schedule?
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Call our toll-free line for the most current stop list.
              </p>
              <a
                href="tel:18778849346"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded bg-brand px-4 py-2.5 text-sm font-semibold text-brand-foreground hover:bg-brand-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                1-877-884-WEGO
              </a>
            </section>

            <section
              aria-labelledby="legend-heading"
              className="rounded-lg border border-border p-5"
            >
              <h2 id="legend-heading" className="text-xl font-semibold">Legend</h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className={`inline-flex rounded px-2 py-0.5 text-xs font-semibold uppercase tracking-wide ${TYPE_BADGE.clinic}`}>
                    Clinic Stop
                  </span>
                  <span className="text-muted-foreground">Open to public</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className={`inline-flex rounded px-2 py-0.5 text-xs font-semibold uppercase tracking-wide ${TYPE_BADGE.special}`}>
                    Special Event
                  </span>
                  <span className="text-muted-foreground">Community event</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className={`inline-flex rounded px-2 py-0.5 text-xs font-semibold uppercase tracking-wide ${TYPE_BADGE.maintenance}`}>
                    Maintenance
                  </span>
                  <span className="text-muted-foreground">Unit unavailable</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className={`inline-flex rounded px-2 py-0.5 text-xs font-semibold uppercase tracking-wide ${TYPE_BADGE.tbd}`}>
                    TBD
                  </span>
                  <span className="text-muted-foreground">Pending confirmation</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className={`inline-flex rounded px-2 py-0.5 text-xs font-semibold uppercase tracking-wide ${TYPE_BADGE.holiday}`}>
                    Holiday
                  </span>
                  <span className="text-muted-foreground">No Mobile Unit services</span>
                </li>
              </ul>
            </section>
          </aside>
        </div>
      </div>

      {/* Sticky CTA banner */}
      <div
        role="region"
        aria-label="Mobile Health Clinic contact"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-primary text-primary-foreground shadow-lg print:hidden"
      >
        <div className="container flex flex-col items-center justify-between gap-2 py-3 text-center sm:flex-row sm:text-left">
          <p className="text-sm font-semibold sm:text-base">
            We Go Where You Are
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm">
            <a
              href="tel:18778849346"
              className="inline-flex items-center gap-1 font-semibold underline-offset-2 hover:underline focus-visible:underline"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call 1-877-884-WEGO
            </a>
            <ManagedLink
              slug="wego-site"
              defaultHref="https://www.ecphd.com/wego"
              defaultLabel="www.ecphd.com/wego"
              className="font-semibold underline-offset-2 hover:underline focus-visible:underline"
            />
          </div>
        </div>
      </div>
    </WegoLayout>
  );
};

const EntryRow = ({ entry, cancelled = false }: { entry: ScheduleEntry; cancelled?: boolean }) => {
  const showCounty = isPublic(entry) && entry.county;
  return (
    <li className={`border-t border-border pt-4 first:border-0 first:pt-0 ${cancelled ? "line-through decoration-destructive/70 decoration-2 text-muted-foreground" : ""}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-semibold uppercase tracking-wide no-underline ${TYPE_BADGE[entry.type]}`}
        >
          {entryTypeLabel(entry.type)}
        </span>
        {cancelled && (
          <span className="inline-flex items-center rounded bg-destructive px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-destructive-foreground no-underline">
            Canceled
          </span>
        )}
        {showCounty && (
          <h3 className="text-lg font-semibold text-foreground">
            {entry.county} County
          </h3>
        )}
        {!isPublic(entry) && entry.note && (
          <span className="text-sm text-muted-foreground">{entry.note}</span>
        )}
      </div>

      {(entry.time || entry.location || entry.address) && (
        <dl className="mt-3 space-y-2 text-sm">
          {entry.time && (
            <div className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="sr-only">Time</dt>
                <dd className="font-medium text-foreground">{entry.time}</dd>
              </div>
            </div>
          )}
          {(entry.location || entry.address) && (
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="sr-only">Location</dt>
                <dd className="leading-relaxed text-foreground">
                  {entry.location && (
                    <span className="block font-medium">{entry.location}</span>
                  )}
                  {entry.address && (
                    <address className="not-italic text-muted-foreground">
                      {entry.address}
                    </address>
                  )}
                  {hasDirections(entry) && (
                    <a
                      href={mapsHref(entry)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-primary underline-offset-2 hover:underline focus-visible:underline"
                      aria-label={`Open ${entry.location ?? "location"} in Google Maps (opens in new tab)`}
                    >
                      Get directions
                    </a>
                  )}
                </dd>
              </div>
            </div>
          )}
        </dl>
      )}
    </li>
  );
};

export default WegoSchedule;
