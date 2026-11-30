import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { todayKeyET, type ScheduleException } from "@/lib/clinicSchedule";

export const SCHEDULE_EXCEPTIONS_KEY = ["schedule-exceptions", "published"] as const;

/** Published schedule exceptions — the one source every public schedule display reads. */
export function useScheduleExceptions() {
  const query = useQuery({
    queryKey: SCHEDULE_EXCEPTIONS_KEY,
    queryFn: async (): Promise<ScheduleException[]> => {
      const { data, error } = await supabase
        .from("schedule_exceptions")
        .select("id, title, kind, is_emergency, districtwide, county_slugs, site_name, start_date, end_date, open_time, close_time, public_note, status")
        .eq("status", "published")
        .order("start_date", { ascending: true });
      if (error) throw error;
      return (data ?? []) as ScheduleException[];
    },
  });
  return { exceptions: query.data ?? [], isLoading: query.isLoading, isError: query.isError };
}

/** Today's Eastern-Time date, re-checked every minute so notices roll over without a reload. */
export function useTodayET(): string {
  const [today, setToday] = useState(() => todayKeyET());
  useEffect(() => {
    const id = window.setInterval(() => setToday(todayKeyET()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return today;
}
