# December 2026 Clinic Schedule and Holiday Hours

## What visitors will see

1. **Warren and Lincoln county pages and county cards** show who is available on which days, in a small table that separates nursing services from receptionist help. Existing opening and closing times stay exactly as they are.
   - Warren: nursing Monday and Wednesday; receptionist Monday–Thursday; Friday stays closed as it is today.
   - Lincoln: nursing Tuesday, Thursday and Friday; receptionist Monday–Friday; Monday and Wednesday marked "Receptionist only — no nursing services".
2. **Holiday alerts on each county page** list only that county's upcoming changes, with the full weekday and date. Each line disappears after its date passes (Eastern Time), and on the day itself the hours area shows "Today: Closed" / "Today: Closes at noon" above the regular hours. Regular hours are never edited, so they simply show again afterwards.
3. **A public notice** titled "December 2026 Clinic Schedule and Holiday Hours" in News & Events, containing the Warren and Lincoln staffing schedules and one holiday table in date order. It is featured on the homepage and a homepage banner links to it; both come off the homepage after January 1, 2027 (the notice stays in the archive).
4. **Printable notices** for Warren and for Lincoln: an accessible web page each, with Print Notice and Download PDF buttons, US Letter portrait, district branding, large high-contrast text. Each includes that county's staffing schedule and its own holiday dates. No staff names or internal notes.

## Holiday dates to be entered

| Date | Change |
|---|---|
| Tue, Dec 15 | Jefferson closed |
| Tue, Dec 22 | Emanuel closes at 4:30 PM |
| Wed, Dec 23 | Glascock, Lincoln, Wilkes, Taliaferro, McDuffie, Columbia, Richmond, Jenkins close at noon |
| Wed, Dec 23 | Emanuel and Burke closed |
| Wed, Dec 23 | Warren, Jefferson, Screven: "Reduced hours — please call before visiting" (no times shown until confirmed) |
| Thu, Dec 24 | All locations closed |
| Fri, Dec 25 | All locations closed |
| Mon, Dec 28 | Taliaferro closed |
| Tue, Dec 29 | Wilkes open 8 AM – noon |
| Wed, Dec 30 | Wilkes open 8 AM – noon; Warren closed |
| Thu, Dec 31 | Warren and Wilkes closed; all other counties close at noon |
| Fri, Jan 1, 2027 | All locations closed |

All weekdays were checked against the calendar and match.

## Open items

- **Richmond locations** for the noon closings (Dec 23 and 31): waiting on your answer. Until then the plan covers Laney Walker and South Augusta only, as named in the brief.
- **Warren, Jefferson, Screven on Dec 23**: shown as reduced hours / call ahead until you send the confirmed times; adding them later is a content update that appears right away.
- **Warren Friday**: already listed as closed; left unchanged.
- Noticed but not part of this work: Taliaferro's county card says "Fri 8:00 AM – 1:00 PM (call for appt.)" while its page table says Friday closed. Not touched unless you ask.

## Steps

1. Add the holiday-exception store and the staffing field, and enter the dates above plus the two staffing schedules.
2. Add the shared "what applies today / what's coming" logic with tests (date override, expiry after the date, regular hours restored, Eastern Time, weekday matches date).
3. Show staffing tables and holiday alerts on county pages and county cards.
4. Publish the notice article, feature it, and set the homepage banner, all ending after Jan 1, 2027.
5. Build the two printable notice pages and their tagged PDFs.
6. Check every date, weekday and county in the preview on desktop and phone, with keyboard, then build a new package for Pair.

Mobile Health Clinic schedules, other county records and unrelated pages are not changed.

## Technical details

- New table `county_schedule_exceptions` (county_slug, optional site_name, exception_date, kind: closed | closes_early | modified_hours | reduced_call, optional open/close text, public note, published), with GRANTs and RLS mirroring `county_hours` (public reads published rows; editors write; admins delete). One row per county per date; "all locations" dates stored as one row per county so each county page reads only its own.
- Add nullable `staffing` JSON column to `county_hours` (rows of days + service); static defaults mirrored in `src/data/counties.ts` so both stay consistent; `applyHoursOverrides` extended to carry it.
- `src/lib/scheduleExceptions.ts`: pure resolver using America/New_York date keys (same approach as `eventOccurrences.ts`); returns today's override and upcoming exceptions; 60-second re-check for rollover. `useScheduleExceptions` hook alongside `useCountyHours`.
- UI changes limited to `CountyPage.tsx`, `CountyTile.tsx`, and a new `CountyHolidayAlert` component; status conveyed by text and icon, not color alone; semantic tables with captions and scoped headers.
- Notice: one `posts` row (not an event, no event date), `homepage_featured` true, `homepage_expires_on` 2027-01-01; `secondaryBanner` in `site_alerts` with `endAt` 2027-01-02T00:00 Eastern. The existing primary banner is left as is.
- Printable notices: routes `/counties/warren/schedule-notice` and `/counties/lincoln/schedule-notice` using existing header/footer, print stylesheet with `@page { size: letter portrait }`; tagged PDFs generated and hosted via Lovable Assets, downloaded through a Blob like the ServSafe form; PDF tag checks added next to the existing ServSafe check. Routes added to search, sitemap and share pages.
- Record the new schedule-source rule in AGENTS.md.

## Optional ideas

- An admin screen for adding and editing holiday exceptions without asking for a content update.
