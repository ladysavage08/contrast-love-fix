import { Link } from "react-router-dom";
import { ArrowRight, CalendarClock } from "lucide-react";
import { counties } from "@/data/counties";
import { useTodayET } from "@/hooks/useScheduleExceptions";
import { formatDateKey, type StaffingDay } from "@/lib/clinicSchedule";
import { SCHEDULE_UPDATE, hasNewSchedule, isScheduleUpdateActive, staffingDayList } from "@/lib/scheduleUpdate";

/** Shared pieces of the temporary "new schedule" promotion; all expire together (see scheduleUpdate.ts). */

const effectiveLabel = () => formatDateKey(SCHEDULE_UPDATE.effective).replace(/^[A-Za-z]+, /, "");

export const NewScheduleBadge = ({ countySlug, today }: { countySlug: string; today: string }) =>
  hasNewSchedule(countySlug, today) ? (
    <span className="inline-flex items-center gap-1 rounded border border-notice-foreground bg-notice-badge px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-notice-foreground">
      <CalendarClock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      New schedule
    </span>
  ) : null;

/** Homepage announcement, shown below the hero. */
export const ScheduleUpdateBanner = () => {
  const today = useTodayET();
  if (!isScheduleUpdateActive(today)) return null;
  const linked = SCHEDULE_UPDATE.counties
    .map((slug) => counties.find((c) => c.slug === slug))
    .filter((c): c is (typeof counties)[number] => !!c);
  return (
    <section
      aria-labelledby="schedule-update-title"
      className="rounded-lg border border-l-8 border-notice-border border-l-notice-accent bg-notice p-5 text-notice-foreground shadow-sm sm:p-6"
    >
      <div className="flex items-start gap-4">
        <CalendarClock className="mt-1 hidden h-10 w-10 shrink-0 text-notice-accent sm:block" aria-hidden="true" />
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide">
            <CalendarClock className="h-4 w-4 shrink-0 text-notice-accent sm:hidden" aria-hidden="true" />
            Important Clinic Schedule Update
          </p>
          <h2 id="schedule-update-title" className="mt-1 text-xl font-bold leading-tight sm:text-2xl">
            New Schedules for Lincoln &amp; Warren Counties
          </h2>
          <p className="mt-1 font-semibold">Effective {effectiveLabel()}</p>
          <p className="mt-2 leading-relaxed">
            Nursing and receptionist availability has changed. Please review the new schedules before
            visiting your health department.
          </p>
          <ul className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {linked.map((county) => (
              <li key={county.slug}>
                <Link
                  to={`/counties/${county.slug}#schedule-update`}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded border-2 border-notice-foreground bg-notice-foreground px-4 py-2 text-sm font-semibold text-notice hover:bg-notice hover:text-notice-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-notice-foreground sm:w-auto"
                >
                  View {county.name.replace(/\s*County$/i, "")} Schedule
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

/** County page callout placed directly above the operating hours. */
export const ScheduleUpdateCallout = ({
  countySlug,
  healthDept,
  staffing,
  today,
}: {
  countySlug: string;
  healthDept: string;
  staffing?: StaffingDay[];
  today: string;
}) => {
  if (!staffing || !hasNewSchedule(countySlug, today)) return null;
  return (
    <section
      id="schedule-update"
      tabIndex={-1}
      aria-labelledby="schedule-update-heading"
      className="scroll-mt-4 rounded-lg border border-l-8 border-notice-border border-l-notice-accent bg-notice p-5 text-notice-foreground shadow-sm"
    >
      <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide">
        <CalendarClock className="h-4 w-4 shrink-0 text-notice-accent" aria-hidden="true" />
        Schedule update
      </p>
      <h2 id="schedule-update-heading" className="mt-1 text-xl font-bold">
        New schedule effective {effectiveLabel()}
      </h2>
      <p className="mt-2">
        Nursing and receptionist availability at the {healthDept} has changed.
      </p>
      <dl className="mt-3 space-y-2">
        <div>
          <dt className="inline font-bold">Nursing support: </dt>
          <dd className="inline">{staffingDayList(staffing, (d) => d.nursing)}.</dd>
        </div>
        <div>
          <dt className="inline font-bold">Receptionist: </dt>
          <dd className="inline">{staffingDayList(staffing, (d) => d.receptionist)}.</dd>
        </div>
      </dl>
      <p className="mt-3 text-sm">
        On receptionist-only days, nursing services are not available. Office hours are listed below.
      </p>
    </section>
  );
};
