import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ChevronRight, Download, Printer } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { StaffingTable } from "@/components/CountySchedule";
import { counties } from "@/data/counties";
import { applyHoursOverrides, useCountyHours } from "@/hooks/useCountyHours";
import { useScheduleExceptions, useTodayET } from "@/hooks/useScheduleExceptions";
import {
  currentAndUpcoming,
  describeException,
  formatDateKey,
  formatExceptionDates,
} from "@/lib/clinicSchedule";

/**
 * Printable clinic schedule notice (accessible web version + print + PDF)
 * for counties whose nursing and receptionist days differ.
 * Everything shown comes from the central schedule (county_hours + schedule_exceptions).
 */
export const NOTICE_COUNTIES: Record<string, { effective: string; pdf: string }> = {
  warren: { effective: "2026-12-01", pdf: "/notices/warren-county-clinic-schedule-notice.pdf" },
  lincoln: { effective: "2026-12-01", pdf: "/notices/lincoln-county-clinic-schedule-notice.pdf" },
};

const CountyScheduleNotice = () => {
  const { slug = "" } = useParams<{ slug: string }>();
  const overrides = useCountyHours();
  const { exceptions } = useScheduleExceptions();
  const today = useTodayET();
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");

  const base = counties.find((c) => c.slug === slug);
  useEffect(() => {
    if (base) document.title = `${base.healthDept} Clinic Schedule Notice | East Central Health District`;
  }, [base]);
  const config = NOTICE_COUNTIES[slug];
  if (!base) return <Navigate to="/counties" replace />;
  if (!config) return <Navigate to={`/counties/${slug}`} replace />;

  const county = applyHoursOverrides(base, overrides);
  const holidays = currentAndUpcoming(exceptions, county.slug, today);
  const fileName = config.pdf.split("/").pop() ?? "clinic-schedule-notice.pdf";

  async function downloadPdf() {
    setDownloading(true);
    setError("");
    try {
      const response = await fetch(config.pdf);
      if (!response.ok) throw new Error("Download failed");
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch {
      setError("The download could not be completed. Use Print Notice and choose “Save as PDF” to save a copy.");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground print:min-h-0">
      <div className="print:hidden">
        <SiteHeader currentCountySlug={county.slug} />
        <nav aria-label="Breadcrumb" className="border-b border-border bg-muted/40">
          <ol className="container flex flex-wrap items-center gap-1 py-3 text-sm">
            <li><a href="/" className="text-primary underline-offset-2 hover:underline focus-visible:underline">Home</a></li>
            <li aria-hidden="true" className="text-muted-foreground"><ChevronRight className="h-4 w-4" /></li>
            <li><Link to="/counties" className="text-primary underline-offset-2 hover:underline focus-visible:underline">Counties</Link></li>
            <li aria-hidden="true" className="text-muted-foreground"><ChevronRight className="h-4 w-4" /></li>
            <li><Link to={`/counties/${county.slug}`} className="text-primary underline-offset-2 hover:underline focus-visible:underline">{county.name}</Link></li>
            <li aria-hidden="true" className="text-muted-foreground"><ChevronRight className="h-4 w-4" /></li>
            <li aria-current="page" className="font-medium text-foreground">Clinic Schedule Notice</li>
          </ol>
        </nav>
      </div>

      <main id="main" className="container max-w-3xl py-6 md:py-10 print:max-w-none print:p-0">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap print:hidden">
          <Button onClick={() => window.print()} className="h-auto min-h-11 whitespace-normal bg-brand text-brand-foreground hover:bg-brand-hover">
            <Printer aria-hidden="true" />Print Notice
          </Button>
          <Button variant="outline" onClick={downloadPdf} disabled={downloading} className="h-auto min-h-11 whitespace-normal">
            <Download aria-hidden="true" />{downloading ? "Downloading…" : "Download PDF"}
          </Button>
        </div>
        {error && <p role="alert" className="mb-4 text-destructive print:hidden">{error}</p>}

        <article className="print-notice rounded-lg border-2 border-foreground bg-card p-6 text-foreground sm:p-8 print:rounded-none print:border-0 print:p-0">
          <header className="border-b-4 border-brand pb-4">
            <p className="text-sm font-bold uppercase tracking-wide text-brand">
              East Central Health District · Georgia Department of Public Health
            </p>
            <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">
              {county.healthDept}
            </h1>
            <p className="mt-1 text-2xl font-semibold">Clinic Schedule Notice</p>
            <p className="mt-2 text-lg">
              Effective {formatDateKey(config.effective)}
            </p>
          </header>

          {!county.staffing ? (
            <p role="status" className="mt-6 text-lg">Loading the current schedule…</p>
          ) : (
            <>
              <section aria-labelledby="notice-staffing" className="mt-6">
                <h2 id="notice-staffing" className="text-2xl font-bold">Nursing and receptionist availability</h2>
                <p className="mt-2 text-lg">
                  Nursing services are offered only on the days marked below. On other open days, a
                  receptionist can help with questions, appointments and paperwork.
                </p>
                <div className="mt-3">
                  <StaffingTable staffing={county.staffing} countyName={county.name} large />
                </div>
              </section>

              {county.hours && county.hours.length > 0 && (
                <section aria-labelledby="notice-hours" className="mt-6">
                  <h2 id="notice-hours" className="text-2xl font-bold">Regular office hours</h2>
                  <table className="mt-3 w-full text-left text-lg">
                    <caption className="sr-only">{county.name} regular office hours</caption>
                    <thead>
                      <tr className="border-b-2 border-foreground">
                        <th scope="col" className="py-2 pr-4 font-semibold">Days</th>
                        <th scope="col" className="py-2 font-semibold">Hours</th>
                      </tr>
                    </thead>
                    <tbody>
                      {county.hours.map((row) => (
                        <tr key={row.days} className="border-b border-border last:border-0">
                          <th scope="row" className="py-2 pr-4 font-medium">{row.days}</th>
                          <td className="py-2">{row.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </section>
              )}

              {holidays.length > 0 && (
                <section aria-labelledby="notice-holidays" className="mt-6 break-inside-avoid">
                  <h2 id="notice-holidays" className="text-2xl font-bold">Holiday schedule changes</h2>
                  <p className="mt-2 text-lg">These dates replace the regular hours for that day only.</p>
                  <table className="mt-3 w-full text-left text-lg">
                    <caption className="sr-only">{county.name} holiday schedule changes by date</caption>
                    <thead>
                      <tr className="border-b-2 border-foreground">
                        <th scope="col" className="py-2 pr-4 font-semibold">Date</th>
                        <th scope="col" className="py-2 font-semibold">Schedule</th>
                      </tr>
                    </thead>
                    <tbody>
                      {holidays.map((ex) => (
                        <tr key={ex.id} className="border-b border-border last:border-0">
                          <th scope="row" className="py-2 pr-4 font-medium">{formatExceptionDates(ex)}</th>
                          <td className="py-2 font-semibold">{describeException(ex)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </section>
              )}

              <footer className="mt-6 break-inside-avoid border-t-2 border-foreground pt-4 text-lg">
                <p className="font-bold">{county.healthDept}</p>
                {county.address && (
                  <address className="not-italic">
                    {county.address.street}, {county.address.cityStateZip}
                  </address>
                )}
                {county.phone && county.phoneHref && (
                  <p>
                    Questions? Call{" "}
                    <a href={county.phoneHref} className="font-bold text-primary underline underline-offset-2 print:text-foreground print:no-underline">
                      {county.phone}
                    </a>
                  </p>
                )}
              </footer>
            </>
          )}
        </article>

        <p className="mt-6 print:hidden">
          <Link to={`/counties/${county.slug}`} className="font-medium text-primary underline underline-offset-2">
            Back to {county.healthDept}
          </Link>
        </p>
      </main>

      <div className="print:hidden">
        <SiteFooter />
      </div>
    </div>
  );
};

export default CountyScheduleNotice;
