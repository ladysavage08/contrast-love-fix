import { CalendarClock, Check, Minus } from "lucide-react";
import {
  WEEKDAY_LABELS,
  currentAndUpcoming,
  describeException,
  exceptionTiming,
  formatExceptionDates,
  staffingSummary,
  type ScheduleException,
  type StaffingDay,
} from "@/lib/clinicSchedule";

/**
 * Shared public displays for the central clinic schedule:
 * recurring nursing/receptionist availability (county_hours.staffing) and
 * date-specific holiday exceptions (schedule_exceptions).
 * Status is always written in words; icons and colour only reinforce it.
 */

const Availability = ({ available }: { available: boolean }) => (
  <span className="inline-flex items-center gap-1.5">
    {available ? (
      <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
    ) : (
      <Minus className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
    )}
    <span className={available ? "font-semibold text-foreground" : "text-foreground"}>
      {available ? "Available" : "Not available"}
    </span>
  </span>
);

export const StaffingTable = ({
  staffing,
  countyName,
  large = false,
}: {
  staffing: StaffingDay[];
  countyName: string;
  large?: boolean;
}) => (
  <div className="overflow-x-auto">
    <table className={`w-full text-left ${large ? "text-base" : "text-sm"}`}>
      <caption className="sr-only">
        {countyName} nursing services and receptionist assistance by weekday
      </caption>
      <thead>
        <tr className="border-b border-border">
          <th scope="col" className="py-2 pr-4 font-semibold">Day</th>
          <th scope="col" className="py-2 pr-4 font-semibold">Nursing services</th>
          <th scope="col" className="py-2 font-semibold">Receptionist assistance</th>
        </tr>
      </thead>
      <tbody>
        {staffing.map((day) => (
          <tr key={day.day} className="border-b border-border last:border-0">
            <th scope="row" className="py-2 pr-4 font-medium text-foreground">
              {WEEKDAY_LABELS[day.day]}
              {!day.nursing && day.receptionist && (
                <span className="block text-sm font-normal text-muted-foreground print:text-foreground">
                  {staffingSummary(day)}
                </span>
              )}
            </th>
            <td className="py-2 pr-4"><Availability available={day.nursing} /></td>
            <td className="py-2"><Availability available={day.receptionist} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/** One county's holiday changes that have not ended yet; each line drops off after its date (Eastern Time). */
export const CountyHolidayAlert = ({
  exceptions,
  countySlug,
  countyName,
  today,
}: {
  exceptions: ScheduleException[];
  countySlug: string;
  countyName: string;
  today: string;
}) => {
  const items = currentAndUpcoming(exceptions, countySlug, today);
  if (items.length === 0) return null;
  return (
    <section
      aria-labelledby="holiday-alert-heading"
      className="mb-6 rounded-lg border border-l-4 border-border border-l-accent-gold bg-muted/40 p-5 md:mb-8"
    >
      <h2 id="holiday-alert-heading" className="flex items-center gap-2 text-xl font-semibold text-foreground">
        <CalendarClock className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        Holiday schedule changes
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        These dates replace the regular {countyName} hours for that day only. Regular hours apply on all other days.
      </p>
      <ul className="mt-3 space-y-2 text-sm">
        {items.map((ex) => (
          <li key={ex.id} className="flex flex-col gap-0.5 border-b border-border pb-2 last:border-0 last:pb-0 sm:flex-row sm:gap-3">
            <span className="font-semibold text-foreground sm:w-80 sm:shrink-0">
              {exceptionTiming(ex, today) === "active" && <span className="mr-1 uppercase">Today:</span>}
              {formatExceptionDates(ex)}
            </span>
            <span className="text-foreground">
              {describeException(ex)}
              {ex.public_note ? ` — ${ex.public_note}` : ""}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};
